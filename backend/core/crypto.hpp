#ifndef CRYPTO_HPP
#define CRYPTO_HPP
#include <optional>
#include <string>

bool initCrypto();
std::string hashPassword(const std::string& password);
bool verifyPassword(const std::string& hashed_password, const std::string& password);

// keys are raw bytes; anything meant for storage is hex text
struct KeyPair {
    std::string publicKey;
    std::string secretKey;
};
KeyPair generateKeyPair();

std::string lockSecretKey(const std::string& secretKey, const std::string& password);
std::optional<std::string> unlockSecretKey(const std::string& locked, const std::string& password);

std::string toHex(const std::string& bytes);
std::optional<std::string> fromHex(const std::string& hex);
// HKDF-SHA256: turns a 32-byte KEM shared secret into a 32-byte encryption key
void deriveKey(unsigned char key[32], const unsigned char sharedSecret[32],
               const std::string& sender, const std::string& receiver);


// what the sender stores or transmits (raw bytes, none of it secret)
struct EncryptedMessage {
    std::string kemCiphertext;
    std::string nonce;
    std::string ciphertext;
};

// ML-KEM-768. The caller must wipe secretKey when done with it.
KeyPair generateKeypair();
std::optional<EncryptedMessage> encryptMessage(const std::string& receiverPublicKey,
                                               const std::string& plaintext,
                                               const std::string& sender,
                                               const std::string& receiver);
std::optional<std::string> decryptMessage(const std::string& privateKey,
                                          const std::string& kemCiphertext,
                                          const std::string& nonce,
                                          const std::string& ciphertext,
                                          const std::string& sender,
                                          const std::string& receiver);
 
#endif