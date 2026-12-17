"""
Sample module for **Monokai Kai** with *italic* and `code` text.

See: https://example.com
"""

import os
import re
from abc import ABC
from dataclasses import dataclass, replace
from enum import Enum
from typing import ClassVar, Final, Protocol, TypeVar
from warnings import deprecated

MAX_COUNT: Final = 0xff
T = TypeVar("T")


class Status(Enum):
    """Status of a user."""

    ACTIVE = "active"
    LEGACY = "legacy"
    """Deprecated: Use :attr:`ACTIVE` instead."""


class Printable(Protocol[T]):
    """A type that can format a value."""

    def print(self, value: T) -> str:
        """
        Formats a value.

        :param value: The value to format.
        :return: The formatted text.
        """
        ...


@dataclass(frozen=True)
class User:
    """An immutable user record."""

    id: int
    name: str
    status: Status | None = None


class Base(ABC):
    """Abstract base class."""


class Example(Base, Printable[T]):
    VERSION: Final = "1.2.3"
    count: ClassVar[int] = 0

    def __init__(self, name: str) -> None:
        self._name = name
        Example.count += 1

    def print(self, value: T) -> str:
        pattern = re.compile(r"^v?(\d+)\.[0-9a-z]+$", re.IGNORECASE)
        label = "valid" if pattern.match(Example.VERSION) else "invalid"
        return f"{self._name}: {value} ({label}, {1.5e-3})\n"

    @deprecated("Use print() instead.")
    def legacy_print(self, value: T) -> None:
        print(self.print(value))

    @staticmethod
    def create() -> "Example[User]":
        return Example[User](os.path.basename("/tmp/example"))


if __name__ == "__main__":
    # Line comment: https://example.com
    user = User(1, "Kai", Status.ACTIVE)
    example = Example.create()
    for n in filter(lambda n: n % 2 != 0, [1, 2, 3]):
        example.legacy_print(replace(user, id=n))
    print(user.status.value.upper() if user.status else None, max(MAX_COUNT, Example.count), True)
    counts = {"max": MAX_COUNT}
    print(counts["max"], [1, 2, 3][:2])
