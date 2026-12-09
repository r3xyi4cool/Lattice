#include "auth.hpp"
#include "database.hpp"
#include <sodium.h>
#include <cctype>
#include <cstddef>
#include <stdexcept>
#include <string>

bool initAuth() {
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

LoginResult loginUser(const std::string& username, const std::string& password) {
    // Dummy hash so an unknown user takes the same time as a real one.
    // Created on the first call of loginUser.
    static const std::string dummyHash = hashPassword("dummy-password");

    std::string stored = dbGetPasswordHash(username); // fetch hash from the database
    bool userExists = !stored.empty();
    bool ok = verifyPassword(userExists ? stored : dummyHash, password);

    return (userExists && ok) ? LoginResult::Success : LoginResult::InvalidCredentials;
}

static constexpr std::size_t MIN_USERNAME_LEN = 3;
static constexpr std::size_t MAX_USERNAME_LEN = 32;
static constexpr std::size_t MIN_PASSWORD_LEN = 8;

// letters, digits, '_', '.', '-' only
static bool isValidUsername(const std::string& username) {
    if (username.size() < MIN_USERNAME_LEN || username.size() > MAX_USERNAME_LEN) {
        return false;
    }
    for (unsigned char c : username) {
        if (!(std::isalnum(c) || c == '_' || c == '.' || c == '-')) {
            return false;
        }
    }
    return true;
}

RegisterResult registerUser(const std::string& username, const std::string& password) {
    if (!isValidUsername(username)) {
        return RegisterResult::InvalidUsername;
    }
    if (password.size() < MIN_PASSWORD_LEN) {
        return RegisterResult::WeakPassword;
    }

    try {
        std::string hash = hashPassword(password);
        if (!dbAddUser(username, hash)) {
            return RegisterResult::UsernameTaken; // only unique usernames
        }
        return RegisterResult::Success;
    } catch (const std::exception&) {
        return RegisterResult::Error; // hashing failed
    }
}