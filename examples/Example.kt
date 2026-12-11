/*
 * Block comment: https://example.com/docs
 */
package example

import java.util.Locale
import kotlin.math.*

const val MAX_COUNT = 0xff

/** Status of a [User]. */
enum class Status {
  ACTIVE,

  /** Use [ACTIVE] instead. */
  @Deprecated("Use ACTIVE instead.", ReplaceWith("ACTIVE"))
  LEGACY,
}

/** A type that can format a value. */
fun interface Printable<T> {
  /**
   * Formats a value.
   * @param value The value to format.
   * @return The formatted text.
   */
  fun print(value: T): String
}

/** An immutable user record. */
data class User(val id: Int, val name: String, val status: Status?)

abstract class Base

/**
 * Sample class for **Monokai Kai** with *italic* and `code` text.
 * @see <https://example.com>
 */
class Example<T>(private val name: String) : Base(), Printable<T> {
  init {
    count++
  }

  override fun print(value: T): String {
    val pattern = Regex("""^v?(\d+)\.[0-9a-z]+$""", RegexOption.IGNORE_CASE)
    val label = if (pattern.matches(VERSION)) "valid" else "invalid"
    return "${this.name}: $value ($label, ${1.5e-3f})\n"
  }

  @Deprecated("Use print instead.", ReplaceWith("print(value)"))
  fun legacyPrint(value: T) {
    println(print(value))
  }

  companion object {
    const val VERSION = "1.2.3"
    var count = 0
      private set

    @JvmStatic
    fun create(): Example<User> = Example("Example".lowercase(Locale.ROOT))
  }
}

fun main() {
  // Line comment: https://example.com
  val user = User(1, "Kai", Status.ACTIVE)
  val example = Example.create()
  for (id in listOf(1, 2, 3).filter { it % 2 != 0 }) {
    example.legacyPrint(user.copy(id = id))
  }
  println(listOf(user.status, null, true, max(MAX_COUNT, Example.count)))
}
