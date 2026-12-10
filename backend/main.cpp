#include "auth.hpp"
#include "database.hpp"
#include <iostream>
#include <string>
#include "crypto.hpp"
#include <cstdlib>

// prints a prompt and reads one full line
static std::string ask(const std::string& label) {
    std::cout << label;
    std::string s;
    std::getline(std::cin, s);
    return s;
}

// prints the stored row for a user
static void showRow(const std::string& username) {
    int id = 0;
    std::string hash;
    if (!dbGetUserRow(username, id, hash)) {
        std::cout << "No row found for \"" << username << "\"\n";
        return;
    }
    std::cout << "\n--- Row in database ---\n"
              << "id            : " << id << "\n"
              << "username      : " << username << "\n"
              << "password_hash : " << hash << "\n";
}

static void doRegister() {
    std::string user = ask("Username: ");
    std::string pass = ask("Password: ");

    switch (registerUser(user, pass)) {
        case RegisterResult::Success:
            std::cout << "\nRegistered!\n";
            showRow(user);
            break;
        case RegisterResult::UsernameTaken: std::cout << "Username alrdy there try a new one \n"; break;
        case RegisterResult::InvalidUsername:
            std::cout << "Username must be 3-32 characters: letters, digits, '_', '.' or '-'\n";
            break;
        case RegisterResult::WeakPassword:
            std::cout << "Password must be at least 8 characters\n";
            break;
        case RegisterResult::InvalidInput:  std::cout << "Invalid input\n"; break;
        case RegisterResult::Error:         std::cout << "you messed up somewhere\n"; break;
    }
}

static void doLogin() {
    std::string user = ask("Username: ");
    std::string pass = ask("Password: ");

    if (loginUser(user, pass) == LoginResult::Success)
        std::cout << "Login successful !!!!!!!!!\n";
    else
        std::cout << "Invalid username or password\n";
}

static void doView() {
    showRow(ask("Username: "));
}

int main() {
    if (!initCrypto()) { std::cerr << "libsodium init failed\n"; return 1; }
    const char* env = std::getenv("LATTICE_DB_PATH");
    std::string dbPath = env ? env : "database/tester/enigma_test.db";
    if (!connectDB(dbPath)) return 1;

    while (true) {
        std::cout << "\n===== MENU =====\n"
                  << "1. Register\n"
                  << "2. Login\n"
                  << "3. View user row\n"
                  << "0. Exit\n";
        std::string choice = ask("Choose: ");

        if      (choice == "1") doRegister();
        else if (choice == "2") doLogin();
        else if (choice == "3") doView();
        else if (choice == "0") break;
        else std::cout << "Invalid choice\n";
    }

    closeDB();
    std::cout << "Adios AMigossss!\n";
}