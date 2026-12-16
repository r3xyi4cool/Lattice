#include <oqs/oqs.h>
#include <sodium.h>
#include <iostream>
#include "crypto.hpp"

int main() {
    if (sodium_init() < 0) return 1;
    OQS_init();

    uint8_t publicKey[OQS_KEM_ml_kem_768_length_public_key];
    uint8_t secretKey[OQS_KEM_ml_kem_768_length_secret_key];
    uint8_t cipher[OQS_KEM_ml_kem_768_length_ciphertext];
    uint8_t senderSecret[OQS_KEM_ml_kem_768_length_shared_secret];
    uint8_t receiverSecret[OQS_KEM_ml_kem_768_length_shared_secret];

    // receiver makes a key pair, sender encapsulates, receiver decapsulates
    bool ok =
        OQS_KEM_ml_kem_768_keypair(publicKey, secretKey) == OQS_SUCCESS &&
        OQS_KEM_ml_kem_768_encaps(cipher, senderSecret, publicKey) == OQS_SUCCESS &&
        OQS_KEM_ml_kem_768_decaps(receiverSecret, cipher, secretKey) == OQS_SUCCESS &&
        sodium_memcmp(senderSecret, receiverSecret, sizeof senderSecret) == 0;

    // both sides derive the key; swapping the names must give a different one
    uint8_t senderKey[32], receiverKey[32], swappedKey[32];
    deriveKey(senderKey, senderSecret, "alice", "bob");
    deriveKey(receiverKey, receiverSecret, "alice", "bob");
    deriveKey(swappedKey, receiverSecret, "bob", "alice");
    ok = ok && sodium_memcmp(senderKey, receiverKey, 32) == 0 &&
         sodium_memcmp(senderKey, swappedKey, 32) != 0;

    sodium_memzero(senderKey, sizeof senderKey);
    sodium_memzero(receiverKey, sizeof receiverKey);
    sodium_memzero(swappedKey, sizeof swappedKey);

    sodium_memzero(secretKey, sizeof secretKey);
    sodium_memzero(senderSecret, sizeof senderSecret);
    sodium_memzero(receiverSecret, sizeof receiverSecret);
    OQS_destroy();

    std::cout << (ok ? "Shared secrets match\n" : "FAILED\n");
    return ok ? 0 : 1;
}