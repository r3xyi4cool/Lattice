#include <catch2/catch_test_macros.hpp>
#include "crypto.hpp"
#include <string>

// a copy with one bit changed
static std::string flipped(std::string s) {
    s[0] ^= 1;
    return s;
}

// one message from alice to bob, shared by the tests below
struct Sent {
    KeyPair bob;
    EncryptedMessage msg;

    Sent() {
        REQUIRE(initCrypto());
        bob = generateKeypair();
        auto result = encryptMessage(bob.publicKey, "hello bob", "alice", "bob");
        REQUIRE(result.has_value());
        msg = *result;
    }
};

TEST_CASE_METHOD(Sent, "round trip") {
    CHECK(decryptMessage(bob.secretKey, msg.kemCiphertext, msg.nonce, msg.ciphertext,
                         "alice", "bob") == "hello bob");

    auto empty = encryptMessage(bob.publicKey, "", "alice", "bob");
    REQUIRE(empty.has_value());
    CHECK(decryptMessage(bob.secretKey, empty->kemCiphertext, empty->nonce, empty->ciphertext,
                         "alice", "bob") == "");
}

TEST_CASE_METHOD(Sent, "wrong private key fails") {
    KeyPair eve = generateKeypair();
    CHECK_FALSE(decryptMessage(eve.secretKey, msg.kemCiphertext, msg.nonce, msg.ciphertext,
                               "alice", "bob"));
}

TEST_CASE_METHOD(Sent, "tampered data fails") {
    CHECK_FALSE(decryptMessage(bob.secretKey, flipped(msg.kemCiphertext), msg.nonce,
                               msg.ciphertext, "alice", "bob"));
    CHECK_FALSE(decryptMessage(bob.secretKey, msg.kemCiphertext, flipped(msg.nonce),
                               msg.ciphertext, "alice", "bob"));
    CHECK_FALSE(decryptMessage(bob.secretKey, msg.kemCiphertext, msg.nonce,
                               flipped(msg.ciphertext), "alice", "bob"));
}

TEST_CASE_METHOD(Sent, "wrong associated data fails") {
    auto open = [&](const std::string& sender, const std::string& receiver) {
        return decryptMessage(bob.secretKey, msg.kemCiphertext, msg.nonce, msg.ciphertext,
                              sender, receiver);
    };
    CHECK_FALSE(open("eve", "bob"));
    CHECK_FALSE(open("alice", "eve"));
    CHECK_FALSE(open("bob", "alice"));
}

TEST_CASE_METHOD(Sent, "wrong sizes are rejected") {
    CHECK_FALSE(encryptMessage("short", "hi", "alice", "bob"));
    CHECK_FALSE(decryptMessage("short", msg.kemCiphertext, msg.nonce, msg.ciphertext,
                               "alice", "bob"));
    CHECK_FALSE(decryptMessage(bob.secretKey, "", msg.nonce, msg.ciphertext, "alice", "bob"));
    CHECK_FALSE(decryptMessage(bob.secretKey, msg.kemCiphertext, "", msg.ciphertext,
                               "alice", "bob"));
    CHECK_FALSE(decryptMessage(bob.secretKey, msg.kemCiphertext, msg.nonce, "",
                               "alice", "bob"));
}