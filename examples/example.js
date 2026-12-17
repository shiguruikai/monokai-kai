/*
 * Block comment: https://example.com/docs
 */

/**
 * Sample module for **Monokai Kai** with *italic* and `code` text.
 * @module example
 * @see https://example.com
 */
import * as path from "node:path";

export const MAX_COUNT = 0xff;

/**
 * Status of a {@link User}.
 * @enum {string}
 */
export const Status = Object.freeze({
  Active: "active",
  /** @deprecated Use {@link Status.Active} instead. */
  Legacy: "legacy",
});

/**
 * A type that can format a value.
 * @template T
 * @typedef {object} Printable
 * @property {(value: T) => string} print - Formats a value.
 */

/**
 * An immutable user record.
 * @typedef {Readonly<{ id: number, name: string, status?: string }>} User
 */

class Base {}

/**
 * @template T
 * @implements {Printable<T>}
 */
export class Example extends Base {
  static VERSION = "1.2.3";
  static count = 0;
  #name;

  /** @param {string} name */
  constructor(name) {
    super();
    this.#name = name;
    Example.count++;
  }

  /**
   * Formats a value.
   * @param {T} value - The value to format.
   * @returns {string} The formatted text.
   */
  print(value) {
    const pattern = /^v?(\d+)\.[0-9a-z]+$/i;
    const label = pattern.test(Example.VERSION) ? "valid" : "invalid";
    return `${this.#name}: ${value} (${label}, ${1.5e-3})\n`;
  }

  /**
   * @param {T} value
   * @deprecated Use {@link Example#print} instead.
   */
  legacyPrint(value) {
    console.log(this.print(value));
  }

  /** @returns {Example<User>} */
  static create() {
    return new Example(path.basename("/tmp/example"));
  }
}

// Line comment: https://example.com
/** @type {User} */
const user = { id: 1, name: "Kai", status: Status.Active };
const example = Example.create();
loop: for (const id of [1, 2, 3].filter((n) => n % 2 !== 0)) {
  example.legacyPrint({ ...user, id });
  if (id === 3) break loop;
}
switch (user.status) { case Status.Active: break; default: break; }
console.log(user.status?.toUpperCase() ?? null, Math.max(MAX_COUNT, Example.count), true, undefined, 1n);
