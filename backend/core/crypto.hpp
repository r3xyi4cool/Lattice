#ifndef CRYPTO_HPP
#define CRYPTO_HPP
#include <string>

bool initCrypto();
std::string hashPassword(const std::string& password);
bool verifyPassword(const std::string& hashed_password, const std::string& password);

#endif