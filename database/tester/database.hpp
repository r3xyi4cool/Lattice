#ifndef DATABASE_HPP
#define DATABASE_HPP

#include <string>
bool connectDB();
void closeDB();
bool dbAddUser(const std::string& username, const std::string& password_hash);
std::string dbGetPasswordHash(const std::string& username);
bool dbGetUserRow(const std::string& username, int& id, std::string& password_hash);

#endif