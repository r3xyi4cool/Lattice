#ifndef AUTH_HPP
#define AUTH_HPP
#include <string>

enum class LoginResult { Success, InvalidCredentials };
enum class RegisterResult { Success, UsernameTaken, InvalidInput, InvalidUsername, WeakPassword, Error };

LoginResult loginUser(const std::string& username, const std::string& password);
RegisterResult registerUser(const std::string& username, const std::string& password);
#endif