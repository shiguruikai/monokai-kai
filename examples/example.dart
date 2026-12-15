/*
 * Block comment: https://example.com/docs
 */

/// Sample module for **Monokai Kai** with *italic* and `code` text.
///
/// See <https://example.com>.
library;

import 'dart:io';
import 'dart:math' as math;

const int maxCount = 0xff;

/// Status of a [User].
enum Status {
  active,
  @Deprecated('Use active instead.')
  legacy,
}

/// A type that can format a value.
abstract interface class Printable<T> {
  /// Formats the [value] and returns the text.
  String print(T value);
}

/// An immutable user record.
class User {
  final int id;
  final String name;
  final Status? status;

  const User({required this.id, required this.name, this.status});
}

abstract class Base {}

class Example<T> extends Base implements Printable<T> {
  static const String version = '1.2.3';
  static int count = 0;
  final String _name;

  Example(this._name) {
    count++;
  }

  @override
  String print(T value) {
    final pattern = RegExp(r'^v?(\d+)\.[0-9a-z]+$', caseSensitive: false);
    final label = pattern.hasMatch(version) ? 'valid' : "invalid";
    return '$_name: ${value.toString()} ($label, ${1.5e-3})\n';
  }

  @Deprecated('Use print instead.')
  void legacyPrint(T value) {
    stdout.write(this.print(value));
  }

  static Example<User> create() {
    return Example<User>('Example'.toLowerCase());
  }
}

void main() {
  // Line comment: https://example.com
  const user = User(id: 1, name: 'Kai', status: Status.active);
  final example = Example.create();
  for (final id in [1, 2, 3].where((n) => n % 2 != 0)) {
    example.legacyPrint(User(id: id, name: user.name, status: user.status));
  }
  print([user.status?.name, null, true, math.max(maxCount, Example.count)]);
}
