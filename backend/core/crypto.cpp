#include "crypto.hpp"
#include <sodium.h>
#include <stdexcept>

bool initCrypto() {
    return sodium_init() >= 0;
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