#ifndef DATABASE_HPP
#define DATABASE_HPP

#include <string>
#include <vector>

// one row of the messages table
struct Message {
    int id;
    std::string sender;
    std::string receiver;
    std::string text;
    std::string sent_at;   // filled in by the database
};

bool connectDB(const std::string& path);
void closeDB();

// ---- users ----
bool dbAddUser(const std::string& username, const std::string& password_hash);
std::string dbGetPasswordHash(const std::string& username);
bool dbGetUserRow(const std::string& username, int& id, std::string& password_hash);
bool dbUserExists(const std::string& username);

// ---- messages ----
bool dbSaveMessage(const std::string& sender, const std::string& receiver, const std::string& text);
std::vector<Message> dbGetInbox(const std::string& username);                                // sent TO this user
std::vector<Message> dbGetConversation(const std::string& userA, const std::string& userB);  // both directions

#endif