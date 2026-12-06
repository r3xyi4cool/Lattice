#include <iostream>
#include "core/misc.hpp"
#include <sodium.h>

int main(){
    if(sodium_init() < 0 ){
        return 1;
    }
    std::string salt = saltgen();
    std::cout << "Salt = " << salt;
}

