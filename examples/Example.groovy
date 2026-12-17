/*
 * Block comment: https://example.com/docs
 */
package example

import groovy.transform.*
import java.nio.file.Paths

/** Status of a {@link User}. */
enum Status {
  ACTIVE,
  /** @deprecated Use {@link #ACTIVE} instead. */
  @Deprecated
  LEGACY
}

/**
 * A type that can format a value.
 * @param <T> The type of the value.
 */
interface Printable<T> {
  /**
   * Formats a value.
   * @param value The value to format.
   * @return The formatted text.
   */
  String print(T value)
}

/** An immutable user record. */
@Immutable
class User {
  int id
  String name
  Status status
}

abstract class Base {}

/**
 * Sample class for <b>Monokai Kai</b> with <i>italic</i> and {@code code} text.
 * @see <a href="https://example.com">example.com</a>
 */
class Example<T> extends Base implements Printable<T> {
  static final int MAX_COUNT = 0xff
  static final String VERSION = '1.2.3'
  static int count = 0
  private final String name

  Example(String name) {
    this.name = name
    count++
  }

  @Override
  String print(T value) {
    def pattern = ~/(?i)^v?(\d+)\.[0-9a-z]+$/
    def label = VERSION ==~ pattern ? 'valid' : 'invalid'
    return "${this.name}: $value ($label, ${1.5e-3f})\n"
  }

  /** @deprecated Use {@link #print} instead. */
  @Deprecated
  void legacyPrint(T value) {
    println print(value)
  }

  static Example<User> create() { new Example<User>(Paths.get('/tmp/example').fileName.toString()) }

  static void main(String[] args) {
    // Line comment: https://example.com
    def user = new User(id: 1, name: 'Kai', status: Status.ACTIVE)
    def example = create()
    for (id in [1, 2, 3].findAll { it % 2 != 0 }) {
      example.legacyPrint(new User(id: id, name: user.name, status: user.status))
    }
    switch (user.status) {
      case Status.ACTIVE: break
      default: break
    }
    println([user.status, null, true, Math.max(MAX_COUNT, count)])
  }
}
