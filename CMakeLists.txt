cmake_minimum_required(VERSION 3.16)
project(enigma CXX)
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

find_package(PkgConfig REQUIRED)
pkg_check_modules(SODIUM REQUIRED IMPORTED_TARGET libsodium)
find_package(SQLite3 REQUIRED)

add_library(core backend/core/auth.cpp backend/core/crypto.cpp database/tester/database.cpp)
target_include_directories(core PUBLIC backend/core database/tester)
target_link_libraries(core PUBLIC PkgConfig::SODIUM SQLite::SQLite3)

add_executable(enigma backend/main.cpp)
target_link_libraries(enigma PRIVATE core)