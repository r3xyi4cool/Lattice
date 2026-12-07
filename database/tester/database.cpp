#include <sqlite3.h>
#include <iostream>
#include <string>
#include "database.hpp"

static sqlite3* db = nullptr; // nullptr means "not connected"

bool connectDB() {
    if (sqlite3_open("database/tester/enigma_test.db", &db) != SQLITE_OK) {
        // sqlite3_errmsg: gives the last error as readable text
        std::cerr << "Database connection failed: " << sqlite3_errmsg(db) << "\n";
        sqlite3_close(db);
        db = nullptr;
        return false;
    }

    const char* createSql =
        "CREATE TABLE IF NOT EXISTS users ("
        "  id INTEGER PRIMARY KEY AUTOINCREMENT,"
        "  username TEXT NOT NULL UNIQUE,"
        "  password_hash TEXT NOT NULL"
        ");";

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

    // sqlite3_finalize: frees the statemnt

    sqlite3_finalize(stmt);

    return rc == SQLITE_DONE; // false if the unique usrnm rule rejected it
}

std::string dbGetPasswordHash(const std::string& username) {
    if (!db) return "";

    const char* sql = "SELECT password_hash FROM users WHERE username = ?;";
    sqlite3_stmt* stmt = nullptr;

    // sqlite3_prepare_v2: turns the SQL text into a stment ready to run
    if (sqlite3_prepare_v2(db, sql, -1, &stmt, nullptr) != SQLITE_OK) {
        std::cerr << "Prepare failed: " << sqlite3_errmsg(db) << "\n";
        return "";
    }

    // sqlite3_bind_text: puts the username into the ? safely
    sqlite3_bind_text(stmt, 1, username.c_str(), -1, SQLITE_TRANSIENT);

    std::string result;
    // sqlite3_step: fetches the next row
    if (sqlite3_step(stmt) == SQLITE_ROW) {
        // sqlite3_column_text: reads column 0 (the hash) from the current row
        const unsigned char* text = sqlite3_column_text(stmt, 0);
        if (text) result = reinterpret_cast<const char*>(text);
    }

    // sqlite3_finalize: frees the statement
    sqlite3_finalize(stmt);
    return result;
}
// used to get the whole row for testing purpose :)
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
        id = sqlite3_column_int(stmt, 0); // reads column 0 (id) as an int
        const unsigned char* text = sqlite3_column_text(stmt, 1);
        password_hash = text ? reinterpret_cast<const char*>(text) : "";
        found = true;
    }

    sqlite3_finalize(stmt);
    return found;
}