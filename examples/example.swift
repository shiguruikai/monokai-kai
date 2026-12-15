/*
 * Block comment: https://example.com/docs
 */

/// Sample module for **Monokai Kai** with *italic* and `code` text.
///
/// - SeeAlso: https://example.com
import Foundation

let maxCount = 0xff

/// Status of a ``User``.
enum Status: String {
  case active
  @available(*, deprecated, message: "Use active instead.")
  case legacy = "legacy"
}

/// A type that can format a value.
protocol Printable<T> {
  associatedtype T

  /// Formats a value.
  ///
  /// - Parameter value: The value to format.
  /// - Returns: The formatted text.
  func print(_ value: T) -> String
}

/// An immutable user record.
struct User {
  let id: Int
  let name: String
  let status: Status?
}

class Base {
  static var count = 0
}

final class Example<T>: Base, Printable {
  static var version: String { "1.2.3" }
  private let name: String

  init(name: String) {
    self.name = name
    super.init()
    Base.count += 1
  }

  func print(_ value: T) -> String {
    let pattern = #/^v?(\d+)\.[0-9a-z]+$/#.ignoresCase()
    let label = Example.version.contains(pattern) ? "valid" : "invalid"
    return "\(self.name): \(value) (\(label), \(1.5e-3))\n"
  }

  @available(*, deprecated, message: "Use print(_:) instead.")
  func legacyPrint(_ value: T) {
    Swift.print(print(value))
  }

  static func create(from path: String = "/tmp/example") -> Example<User> {
    return Example<User>(name: URL(fileURLWithPath: path).lastPathComponent)
  }
}

// Line comment: https://example.com
let user = User(id: 1, name: "Kai", status: .active)
let example = Example<User>.create()
for id in [1, 2, 3].filter({ $0 % 2 != 0 }) {
  example.legacyPrint(User(id: id, name: user.name, status: user.status))
}
print(user.status?.rawValue ?? "none", user.status == nil, true, max(maxCount, Base.count))
