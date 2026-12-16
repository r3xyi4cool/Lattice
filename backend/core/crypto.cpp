#include "crypto.hpp"
#include <sodium.h>
#include <stdexcept>
#include <oqs/oqs.h>

// pointers to a string's bytes, as libsodium expects them
static const unsigned char* in(const std::string& s) {
    return reinterpret_cast<const unsigned char*>(s.data());
}
static unsigned char* out(std::string& s) {
    return reinterpret_cast<unsigned char*>(&s[0]);
}

static std::string randomBytes(std::size_t n) {
    std::string s(n, '\0');
    randombytes_buf(&s[0], n);
    return s;
}

// turns a password and salt into an encryption key (Argon2id)
static std::string keyFromPassword(const std::string& password, const std::string& salt) {
    std::string key(crypto_secretbox_KEYBYTES, '\0');
    if (crypto_pwhash(out(key), key.size(), password.data(), password.size(), in(salt),
                      crypto_pwhash_OPSLIMIT_INTERACTIVE, crypto_pwhash_MEMLIMIT_INTERACTIVE,
                      crypto_pwhash_ALG_ARGON2ID13) != 0) {
        throw std::runtime_error("Key derivation failed");
    }
    return key;
}

bool initCrypto() {
    if (sodium_init() < 0) return false;
    OQS_init();
    return true;
}

std::string hashPassword(const std::string& password) {
    char hashed_password[crypto_pwhash_STRBYTES];
    if (crypto_pwhash_str(  // will generate salt automatically
        hashed_password,
        password.c_str(),
        password.size(),
        crypto_pwhash_OPSLIMIT_INTERACTIVE, // controls how much processing work is needed
        crypto_pwhash_MEMLIMIT_INTERACTIVE  // controls how much RAM is needed
    ) != 0) {
        throw std::runtime_error("Hashing failed");
    }
    return std::string(hashed_password);
}

// checks if the entered password matches the stored hash
bool verifyPassword(const std::string& hashed_password, const std::string& password) {
    return crypto_pwhash_str_verify(
        hashed_password.c_str(),
        password.c_str(),
        password.size()
    ) == 0;
}

std::string toHex(const std::string& bytes) {
    std::string hex(bytes.size() * 2 + 1, '\0');
    sodium_bin2hex(&hex[0], hex.size(), in(bytes), bytes.size());
    hex.pop_back(); // drop the terminating zero
    return hex;
}

std::optional<std::string> fromHex(const std::string& hex) {
    std::string bytes(hex.size() / 2, '\0');
    std::size_t len = 0;
    if (hex.size() % 2 != 0 ||
        sodium_hex2bin(out(bytes), bytes.size(), hex.data(), hex.size(),
                       nullptr, &len, nullptr) != 0 ||
        len != bytes.size()) {
        return std::nullopt;
    }
    return bytes;
}

KeyPair generateKeyPair() {
    KeyPair pair{std::string(crypto_box_PUBLICKEYBYTES, '\0'),
                 std::string(crypto_box_SECRETKEYBYTES, '\0')};
    crypto_box_keypair(out(pair.publicKey), out(pair.secretKey));
    return pair;
}

// stored as hex of: salt | nonce | encrypted key
std::string lockSecretKey(const std::string& secretKey, const std::string& password) {
    std::string salt = randomBytes(crypto_pwhash_SALTBYTES);
    std::string nonce = randomBytes(crypto_secretbox_NONCEBYTES);
    std::string key = keyFromPassword(password, salt);

    std::string cipher(crypto_secretbox_MACBYTES + secretKey.size(), '\0');
    crypto_secretbox_easy(out(cipher), in(secretKey), secretKey.size(), in(nonce), in(key));
    sodium_memzero(&key[0], key.size());
    return toHex(salt + nonce + cipher);
}

std::optional<std::string> unlockSecretKey(const std::string& locked, const std::string& password) {
    auto raw = fromHex(locked);
    const std::size_t header = crypto_pwhash_SALTBYTES + crypto_secretbox_NONCEBYTES;
    if (!raw || raw->size() != header + crypto_secretbox_MACBYTES + crypto_box_SECRETKEYBYTES) {
        return std::nullopt;
    }
    std::string salt = raw->substr(0, crypto_pwhash_SALTBYTES);
    std::string nonce = raw->substr(crypto_pwhash_SALTBYTES, crypto_secretbox_NONCEBYTES);
    std::string cipher = raw->substr(header);
    std::string key = keyFromPassword(password, salt);

    std::string secretKey(crypto_box_SECRETKEYBYTES, '\0');
    int rc = crypto_secretbox_open_easy(out(secretKey), in(cipher), cipher.size(),
                                        in(nonce), in(key));
    sodium_memzero(&key[0], key.size());
    if (rc != 0) return std::nullopt; // wrong password or damaged data
    return secretKey;
}
 
// post-quantum things proudly copied from stackoverflow and calude refinedd it :D 

// lengths go first so that ("ab", "c") and ("a", "bc") give different results
static std::string namesContext(const std::string& sender, const std::string& receiver) {
    return "lattice-message-v1|" +
        std::to_string(sender.size()) + ":" + sender +
        std::to_string(receiver.size()) + ":" + receiver;
}

void deriveKey(unsigned char key[32], const unsigned char sharedSecret[32],
               const std::string& sender, const std::string& receiver) {
    const std::string context = namesContext(sender, receiver);
    unsigned char prk[crypto_kdf_hkdf_sha256_KEYBYTES];
    crypto_kdf_hkdf_sha256_extract(prk, nullptr, 0, sharedSecret, 32);
    crypto_kdf_hkdf_sha256_expand(key, 32, context.data(), context.size(), prk);
    sodium_memzero(prk, sizeof prk);
}

KeyPair generateKeypair() {
    KeyPair pair{std::string(OQS_KEM_ml_kem_768_length_public_key, '\0'),
                 std::string(OQS_KEM_ml_kem_768_length_secret_key, '\0')};
    if (OQS_KEM_ml_kem_768_keypair(out(pair.publicKey), out(pair.secretKey)) != OQS_SUCCESS) {
        throw std::runtime_error("Key generation failed");
    }
    return pair;
}

std::optional<EncryptedMessage> encryptMessage(const std::string& receiverPublicKey,
                                               const std::string& plaintext,
                                               const std::string& sender,
                                               const std::string& receiver) {
    if (receiverPublicKey.size() != OQS_KEM_ml_kem_768_length_public_key) return std::nullopt;

    const std::string names = namesContext(sender, receiver);
    EncryptedMessage msg{
        std::string(OQS_KEM_ml_kem_768_length_ciphertext, '\0'),
        randomBytes(crypto_aead_xchacha20poly1305_ietf_NPUBBYTES),
        std::string(plaintext.size() + crypto_aead_xchacha20poly1305_ietf_ABYTES, '\0')};

    unsigned char sharedSecret[OQS_KEM_ml_kem_768_length_shared_secret];
    if (OQS_KEM_ml_kem_768_encaps(out(msg.kemCiphertext), sharedSecret,
                                  in(receiverPublicKey)) != OQS_SUCCESS) {
        sodium_memzero(sharedSecret, sizeof sharedSecret);
        return std::nullopt;
    }
    unsigned char key[crypto_aead_xchacha20poly1305_ietf_KEYBYTES];
    deriveKey(key, sharedSecret, sender, receiver);
    sodium_memzero(sharedSecret, sizeof sharedSecret);

    crypto_aead_xchacha20poly1305_ietf_encrypt(
        out(msg.ciphertext), nullptr, in(plaintext), plaintext.size(),
        in(names), names.size(), nullptr, in(msg.nonce), key);
    sodium_memzero(key, sizeof key);
    return msg;
}

std::optional<std::string> decryptMessage(const std::string& privateKey,
                                          const std::string& kemCiphertext,
                                          const std::string& nonce,
                                          const std::string& ciphertext,
                                          const std::string& sender,
                                          const std::string& receiver) {
    if (privateKey.size() != OQS_KEM_ml_kem_768_length_secret_key ||
        kemCiphertext.size() != OQS_KEM_ml_kem_768_length_ciphertext ||
        nonce.size() != crypto_aead_xchacha20poly1305_ietf_NPUBBYTES ||
        ciphertext.size() < crypto_aead_xchacha20poly1305_ietf_ABYTES) {
        return std::nullopt;
    }
    const std::string names = namesContext(sender, receiver);
    std::string plaintext(ciphertext.size() - crypto_aead_xchacha20poly1305_ietf_ABYTES, '\0');

    unsigned char sharedSecret[OQS_KEM_ml_kem_768_length_shared_secret];
    if (OQS_KEM_ml_kem_768_decaps(sharedSecret, in(kemCiphertext), in(privateKey)) != OQS_SUCCESS) {
        sodium_memzero(sharedSecret, sizeof sharedSecret);
        return std::nullopt;
    }
    unsigned char key[crypto_aead_xchacha20poly1305_ietf_KEYBYTES];
    deriveKey(key, sharedSecret, sender, receiver);
    sodium_memzero(sharedSecret, sizeof sharedSecret);

    // fails if the key, nonce, ciphertext or names are not the ones used to encrypt
    const int rc = crypto_aead_xchacha20poly1305_ietf_decrypt(
        out(plaintext), nullptr, nullptr, in(ciphertext), ciphertext.size(),
        in(names), names.size(), in(nonce), key);
    sodium_memzero(key, sizeof key);
    if (rc != 0) return std::nullopt;
    return plaintext;
}