#include <sqlite3.h>
#include <iostream>
#include <string>
#include <vector>
#include "database.hpp"

static sqlite3* db = nullptr; // nullptr means "not connected"

// reads one column as a std::string (safe if the value is NULL)
static std::string colText(sqlite3_stmt* stmt, int col) {
    const unsigned char* t = sqlite3_column_text(stmt, col);
    return t ? reinterpret_cast<const char*>(t) : "";
}

// builds a Message from the current row (columns: id, sender, receiver, text, sent_at)
static Message readMessage(sqlite3_stmt* stmt) {
    Message m;
    m.id       = sqlite3_column_int(stmt, 0);
    m.sender   = colText(stmt, 1);
    m.receiver = colText(stmt, 2);
    m.text     = colText(stmt, 3);
    m.sent_at  = colText(stmt, 4);
    return m;
}

bool connectDB(const std::string& path) {
    if (sqlite3_open(path.c_str(), &db) != SQLITE_OK) {
        // sqlite3_errmsg: gives the last error as readable text
        std::cerr << "Database connection failed: " << sqlite3_errmsg(db) << "\n";
        sqlite3_close(db);
        db = nullptr;
        return false;
    }

    // sqlite3_exec: runs several SQL statements in one call
    const char* createSql =
        "CREATE TABLE IF NOT EXISTS users ("
        "  id INTEGER PRIMARY KEY AUTOINCREMENT,"
        "  username TEXT NOT NULL UNIQUE,"
        "  password_hash TEXT NOT NULL,"
        "  created_at DATETIME DEFAULT CURRENT_TIMESTAMP"
        ");"
        "CREATE TABLE IF NOT EXISTS messages ("
        "  id INTEGER PRIMARY KEY AUTOINCREMENT,"
        "  sender TEXT NOT NULL,"
        "  receiver TEXT NOT NULL,"
        "  text TEXT NOT NULL,"
        "  sent_at DATETIME DEFAULT CURRENT_TIMESTAMP"
        ");"
        "CREATE INDEX IF NOT EXISTS idx_messages_receiver ON messages(receiver);";

    char* err = nullptr;
    if (sqlite3_exec(db, createSql, nullptr, nullptr, &err) != SQLITE_OK) {
        std::cerr << "Table creation failed: " << err << "\n";
        sqlite3_free(err);
        closeDB();
        return false;
    }

    std::cout << "Database connected!\n";
    return true;
}

void closeDB() {
    if (db) {
        sqlite3_close(db);
        db = nullptr;
    }
}

// ----- USERS

bool dbAddUser(const std::string& username, const std::string& password_hash) {
    if (!db) return false;

    const char* sql = "INSERT INTO users(username, password_hash) VALUES(?, ?);";
    sqlite3_stmt* stmt = nullptr;

    // sqlite3_prepare_v2: turns the SQL text into a statement ready to run
    if (sqlite3_prepare_v2(db, sql, -1, &stmt, nullptr) != SQLITE_OK) {
        std::cerr << "Prepare failed: " << sqlite3_errmsg(db) << "\n";
        return false;
    }

    // sqlite3_bind_text: puts a value into a ? safely (stops SQL injection)
    sqlite3_bind_text(stmt, 1, username.c_str(), -1, SQLITE_TRANSIENT);
    sqlite3_bind_text(stmt, 2, password_hash.c_str(), -1, SQLITE_TRANSIENT);

    // sqlite3_step: runs the statement (DONE = finished, ROW = data ready)
    int rc = sqlite3_step(stmt);

    // sqlite3_finalize: frees the statement
    sqlite3_finalize(stmt);

    return rc == SQLITE_DONE; // false if the unique username rule rejected it
}

std::string dbGetPasswordHash(const std::string& username) {
    if (!db) return "";

    const char* sql = "SELECT password_hash FROM users WHERE username = ?;";
    sqlite3_stmt* stmt = nullptr;

    if (sqlite3_prepare_v2(db, sql, -1, &stmt, nullptr) != SQLITE_OK) {
        std::cerr << "Prepare failed: " << sqlite3_errmsg(db) << "\n";
        return "";
    }

    sqlite3_bind_text(stmt, 1, username.c_str(), -1, SQLITE_TRANSIENT);

    std::string result;
    if (sqlite3_step(stmt) == SQLITE_ROW) {
        // sqlite3_column_text: reads column 0 (the hash) from the current row
        result = colText(stmt, 0);
    }

    sqlite3_finalize(stmt);
    return result;
}

// gets the whole row, for testing
bool dbGetUserRow(const std::string& username, int& id, std::string& password_hash) {
    if (!db) return false;

    const char* sql = "SELECT id, password_hash FROM users WHERE username = ?;";
    sqlite3_stmt* stmt = nullptr;

    if (sqlite3_prepare_v2(db, sql, -1, &stmt, nullptr) != SQLITE_OK) {
        std::cerr << "Prepare failed: " << sqlite3_errmsg(db) << "\n";
        return false;
    }

    sqlite3_bind_text(stmt, 1, username.c_str(), -1, SQLITE_TRANSIENT);

    bool found = false;
    if (sqlite3_step(stmt) == SQLITE_ROW) {
        id = sqlite3_column_int(stmt, 0);
        password_hash = colText(stmt, 1);
        found = true;
    }

    sqlite3_finalize(stmt);
    return found;
}

// true if a user with this name exists
bool dbUserExists(const std::string& username) {
    if (!db) return false;

    const char* sql = "SELECT 1 FROM users WHERE username = ? LIMIT 1;";
    sqlite3_stmt* stmt = nullptr;

    if (sqlite3_prepare_v2(db, sql, -1, &stmt, nullptr) != SQLITE_OK) {
        std::cerr << "Prepare failed: " << sqlite3_errmsg(db) << "\n";
        return false;
    }

    sqlite3_bind_text(stmt, 1, username.c_str(), -1, SQLITE_TRANSIENT);

    bool exists = (sqlite3_step(stmt) == SQLITE_ROW); // a row came back = user found

    sqlite3_finalize(stmt);
    return exists;
}


// ----- Message

// saves one message; sent_at is filled in by the database
bool dbSaveMessage(const std::string& sender, const std::string& receiver, const std::string& text) {
    if (!db) return false;

    const char* sql = "INSERT INTO messages(sender, receiver, text) VALUES(?, ?, ?);";
    sqlite3_stmt* stmt = nullptr;

    if (sqlite3_prepare_v2(db, sql, -1, &stmt, nullptr) != SQLITE_OK) {
        std::cerr << "Prepare failed: " << sqlite3_errmsg(db) << "\n";
        return false;
    }

    sqlite3_bind_text(stmt, 1, sender.c_str(),   -1, SQLITE_TRANSIENT);
    sqlite3_bind_text(stmt, 2, receiver.c_str(), -1, SQLITE_TRANSIENT);
    sqlite3_bind_text(stmt, 3, text.c_str(),     -1, SQLITE_TRANSIENT);

    int rc = sqlite3_step(stmt);
    sqlite3_finalize(stmt);

    return rc == SQLITE_DONE;
}

// all messages sent TO this user, oldest first
std::vector<Message> dbGetInbox(const std::string& username) {
    std::vector<Message> result;
    if (!db) return result;

    const char* sql =
        "SELECT id, sender, receiver, text, sent_at "
        "FROM messages WHERE receiver = ? ORDER BY id;";
    sqlite3_stmt* stmt = nullptr;

    if (sqlite3_prepare_v2(db, sql, -1, &stmt, nullptr) != SQLITE_OK) {
        std::cerr << "Prepare failed: " << sqlite3_errmsg(db) << "\n";
        return result;
    }

    sqlite3_bind_text(stmt, 1, username.c_str(), -1, SQLITE_TRANSIENT);

    // loop: each sqlite3_step gives the next row until there are none left
    while (sqlite3_step(stmt) == SQLITE_ROW) {
        result.push_back(readMessage(stmt));
    }

    sqlite3_finalize(stmt);
    return result;
}

// the chat between two users, both directions, oldest first
std::vector<Message> dbGetConversation(const std::string& userA, const std::string& userB) {
    std::vector<Message> result;
    if (!db) return result;

    const char* sql =
        "SELECT id, sender, receiver, text, sent_at FROM messages "
        "WHERE (sender = ? AND receiver = ?) OR (sender = ? AND receiver = ?) "
        "ORDER BY id;";
    sqlite3_stmt* stmt = nullptr;

    if (sqlite3_prepare_v2(db, sql, -1, &stmt, nullptr) != SQLITE_OK) {
        std::cerr << "Prepare failed: " << sqlite3_errmsg(db) << "\n";
        return result;
    }

    sqlite3_bind_text(stmt, 1, userA.c_str(), -1, SQLITE_TRANSIENT); // A -> B
    sqlite3_bind_text(stmt, 2, userB.c_str(), -1, SQLITE_TRANSIENT);
    sqlite3_bind_text(stmt, 3, userB.c_str(), -1, SQLITE_TRANSIENT); // B -> A
    sqlite3_bind_text(stmt, 4, userA.c_str(), -1, SQLITE_TRANSIENT);

    while (sqlite3_step(stmt) == SQLITE_ROW) {
        result.push_back(readMessage(stmt));
    }

    sqlite3_finalize(stmt);
    return result;
}