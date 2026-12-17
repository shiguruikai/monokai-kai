/*
 * Block comment: https://example.com/docs
 */
#include <algorithm>
#include <filesystem>
#include <iostream>
#include <ranges>
#include <regex>
#include <sstream>
#include <string>
#include <vector>

namespace example {
constexpr int MAX_COUNT = 0xff;

/// Status of a User.
enum class Status : int {
  Active,
  /// @deprecated Use Status::Active instead.
  Legacy [[deprecated("Use Active instead.")]],
};

/// A type that can format a value.
template <typename T>
struct Printable {
  /**
   * Formats a value.
   * @param value The value to format.
   * @return The formatted text.
   */
  [[nodiscard]] virtual std::string print(const T& value) const = 0;
};

/// An immutable user record.
struct User {
  int id;
  std::string name;
  Status status;
};
inline std::ostream& operator<<(std::ostream& out, const User& user) { return out << user.name; }

class Base {};

/**
 * Sample class for **Monokai Kai** with *italic* and `code` text.
 * @see https://example.com
 */
template <typename T>
class Example : public Base, public Printable<T> {
 public:
  static constexpr const char* VERSION = "1.2.3";
  static inline int count = 0;
  explicit Example(const std::string& name) : name_(name) { ++count; }

  std::string print(const T& value) const override {
    const bool valid = std::regex_match(VERSION, std::regex(R"(^v?(\d+)\.[0-9a-z]+$)", std::regex::icase));
    std::ostringstream text;
    text << this->name_ << ": " << value << " (" << (valid ? "valid" : "invalid") << ", " << 1.5e-3f << ")\n";
    return text.str();
  }

  /// @deprecated Use print() instead.
  [[deprecated("Use print instead.")]] void legacyPrint(const T& value) const { std::cout << print(value); }

  static Example<User> create() { return Example<User>(std::filesystem::path("/tmp/example").filename().string()); }
 private:
  std::string name_;
};
}  // namespace example

int main() {
  using namespace example;
  // Line comment: https://example.com
  const User user{1, "Kai", Status::Active};
  const auto example = Example<User>::create();
  for (int id : std::vector{1, 2, 3} | std::views::filter([](int n) { return n % 2 != 0; })) {
    example.legacyPrint(User{id, user.name, user.status});
  }
  switch (user.status) {
    case Status::Active: goto done;
    default: break;
  }
  done: std::cout << nullptr << ' ' << true << ' ' << std::max(MAX_COUNT, Example<User>::count) << '\n';
}
