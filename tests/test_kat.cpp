#include <catch2/catch_test_macros.hpp>
#include <oqs/oqs.h>
#include "crypto.hpp"
#include "kat_vectors.hpp"
#include <string>

// hex text to raw bytes
static std::string bytes(const std::string& hex) {
    auto result = fromHex(hex);
    REQUIRE(result.has_value());
    return *result;
}

static const uint8_t* in(const std::string& s) {
    return reinterpret_cast<const uint8_t*>(s.data());
}
static uint8_t* out(std::string& s) {
    return reinterpret_cast<uint8_t*>(&s[0]);
}

TEST_CASE("ML-KEM-768 key generation matches NIST vectors") {
    REQUIRE(initCrypto());
    for (const auto& v : KEYGEN_VECTORS) {
        const std::string seed = bytes(v.d) + bytes(v.z);
        REQUIRE(seed.size() == OQS_KEM_ml_kem_768_length_keypair_seed);
        std::string ek(OQS_KEM_ml_kem_768_length_public_key, '\0');
        std::string dk(OQS_KEM_ml_kem_768_length_secret_key, '\0');

        REQUIRE(OQS_KEM_ml_kem_768_keypair_derand(out(ek), out(dk), in(seed)) == OQS_SUCCESS);
        CHECK(ek == bytes(v.ek));
        CHECK(dk == bytes(v.dk));
    }
}

TEST_CASE("ML-KEM-768 encapsulation matches NIST vectors") {
    REQUIRE(initCrypto());
    for (const auto& v : ENCAPS_VECTORS) {
        const std::string ek = bytes(v.ek), m = bytes(v.m);
        REQUIRE(ek.size() == OQS_KEM_ml_kem_768_length_public_key);
        REQUIRE(m.size() == OQS_KEM_ml_kem_768_length_encaps_seed);
        std::string c(OQS_KEM_ml_kem_768_length_ciphertext, '\0');
        std::string k(OQS_KEM_ml_kem_768_length_shared_secret, '\0');

        REQUIRE(OQS_KEM_ml_kem_768_encaps_derand(out(c), out(k), in(ek), in(m)) == OQS_SUCCESS);
        CHECK(c == bytes(v.c));
        CHECK(k == bytes(v.k));
    }
}

// includes modified ciphertexts, where the expected secret is the rejection value
TEST_CASE("ML-KEM-768 decapsulation matches NIST vectors") {
    REQUIRE(initCrypto());
    for (const auto& v : DECAPS_VECTORS) {
        const std::string dk = bytes(v.dk), c = bytes(v.c);
        REQUIRE(dk.size() == OQS_KEM_ml_kem_768_length_secret_key);
        REQUIRE(c.size() == OQS_KEM_ml_kem_768_length_ciphertext);
        std::string k(OQS_KEM_ml_kem_768_length_shared_secret, '\0');

        REQUIRE(OQS_KEM_ml_kem_768_decaps(out(k), in(c), in(dk)) == OQS_SUCCESS);
        CHECK(k == bytes(v.k));
    }
}