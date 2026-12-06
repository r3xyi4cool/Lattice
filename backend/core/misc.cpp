#include <sodium.h>
#include <string>
std::string saltgen(){
    unsigned char salt[crypto_pwhash_SALTBYTES]; //crypto_pwhas_SALTBYTES means the salt size will be 16 bytes
    randombytes_buf(salt,sizeof(salt));
    return std::string(
        reinterpret_cast<char*>(salt), // used to cnvrt unsigned char to char
        sizeof(salt)
    );
}
