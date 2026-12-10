find_package(Catch2 3 REQUIRED)

add_executable(lattice_tests tests/test_auth.cpp)
target_link_libraries(lattice_tests PRIVATE core Catch2::Catch2WithMain)