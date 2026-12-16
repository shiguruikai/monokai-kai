"""
Sample module for **Monokai Kai** with *italic* and `code` text.

See: https://example.com
"""

from std.collections import Dict
from std.os import getenv

comptime MAX_COUNT = 0xFF


trait Printable:
    """A type that can format a value."""

    def format(self, value: Int) -> String:
        """
        Formats a value.

        Args:
            value: The value to format.

        Returns:
            The formatted text.
        """
        ...


@fieldwise_init
struct User(Copyable, Movable, Writable):
    """
    An immutable user record.

    ```mojo
    var user = User(1, "Kai")
    print(user.name)
    ```
    """

    var id: Int
    var name: String


struct Example[T: Copyable & Writable](Printable):
    comptime VERSION = "1.2.3"

    var name: String
    var value: Self.T

    def __init__(out self, var name: String, value: Self.T):
        self.name = name^
        self.value = value.copy()

    def format(self, value: Int) -> String:
        var label = "valid" if Self.VERSION.startswith("1") else "invalid"
        return String(t"{self.name}: {value} ({label}, {1.5e-3})\n")

    def rename(mut self, var name: String):
        self.name = name^

    @deprecated("Use format() instead.")
    def legacy_format(self, value: Int) -> String:
        return self.format(value)


def create(name: String) raises -> Example[User]:
    if not name:
        raise Error("The name is empty.")
    return Example[User](name.copy(), User(1, "Kai"))


def main() raises:
    # Line comment: https://example.com
    var example = create(getenv("NAME", "example"))
    example.rename("renamed")
    comptime for i in range(3):
        comptime if i % 2 != 0:
            print(example.format(i), end="")

    var scores: Dict[String, Int] = {"alice": 95, "bob": MAX_COUNT}
    for entry in scores.items():
        print(entry.key, entry.value)

    var vector = SIMD[DType.float32, 4](1.0, 2.0, 3.0, 4.0)
    var total: Optional[Float32] = None
    try:
        total = vector.reduce_add()
        _ = create("")
    except error:
        print(t"{example.value.name}: {error}")
    print(total is not None and True)
