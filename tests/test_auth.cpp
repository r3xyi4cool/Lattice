#include <catch2/catch_test_macros.hpp>
#include "auth.hpp"
#include "crypto.hpp"

TEST_CASE("password hashing and verification") {
    REQUIRE(initCrypto());
    std::string hash = hashPassword("correct-password");

    CHECK(hash != "correct-password");
    CHECK(verifyPassword(hash, "correct-password"));
    CHECK_FALSE(verifyPassword(hash, "wrong-password"));
}

TEST_CASE("registration rejects bad input") {
    CHECK(registerUser("ab", "long-enough-pw") == RegisterResult::InvalidUsername);
    CHECK(registerUser("bad name", "long-enough-pw") == RegisterResult::InvalidUsername);
    CHECK(registerUser("rexy", "short") == RegisterResult::WeakPassword);
}