#ifndef LOGGER_HPP
#define LOGGER_HPP
#include <iostream>
#include <string>

inline void logInfo(const std::string& msg)  { std::cerr << "[INFO]  " << msg << '\n'; }
inline void logError(const std::string& msg) { std::cerr << "[ERROR] " << msg << '\n'; }
#endif