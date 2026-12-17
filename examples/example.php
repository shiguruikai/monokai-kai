<?php
/*
 * Block comment: https://example.com/docs
 */

/**
 * Sample file for **Monokai Kai** with *italic* and `code` text.
 * @see https://example.com
 */

namespace MonokaiKai;

use function basename;

const MAX_COUNT = 0xff;

/** Status of a {@see User}. */
enum Status: string {
  case Active = 'active';
  /** @deprecated Use {@see Status::Active} instead. */
  case Legacy = 'legacy';
}

/**
 * A type that can format a value.
 * @template T
 */
interface Printable {
  /**
   * Formats a value.
   * @param T $value The value to format.
   * @return string The formatted text.
   */
  public function print(mixed $value): string;
}

/** An immutable user record. */
final readonly class User {
  public function __construct(public int $id, public string $name, public ?Status $status) {}
  public function __toString(): string { return $this->name; }
}

abstract class Base {}

final class Example extends Base implements Printable {
  public const VERSION = '1.2.3';
  public static int $count = 0;
  private string $name;

  public function __construct(string $name) {
    $this->name = $name;
    self::$count++;
  }

  #[\Override]
  public function print(mixed $value): string {
    $label = preg_match('/^v?(\d+)\.[0-9a-z]+$/i', self::VERSION) ? 'valid' : 'invalid';
    return "{$this->name}: {$value} ({$label}, " . 1.5e-3 . ")\n";
  }

  /** @deprecated Use {@see Example::print()} instead. */
  public function legacyPrint(mixed $value): void {
    echo $this->print($value);
  }

  public static function create(): self { return new self(basename('/tmp/example')); }
}

// Line comment: https://example.com
$user = new User(1, name: $argv[1] ?? 'Kai', status: Status::Active);
$example = Example::create();
/** @var int[] $ids */
$ids = array_filter([1, 2, 3], fn (int $n): bool => $n % 2 !== 0);
foreach ($ids as $id) {
  $example->legacyPrint(new User($id, $user->name, $user->status));
}
var_dump($user->status?->value, null, true, max(MAX_COUNT, Example::$count));
echo <<<'TEXT'
  Usage: php example.php [name]
  TEXT, PHP_EOL;
