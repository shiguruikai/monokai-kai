---
name: sample-creator
description: Create or update the syntax highlighting samples in `examples/` that are used to verify the Monokai Kai theme. Use when the user asks to "create samples", "add a sample for <language>", "generate test code", or "verify theme highlighting".
---

# Sample Creator

The files in `examples/` exist only to check how the theme colors code. Every sample must be
**lean** (no construct repeated without a reason), **comprehensive** (every theme feature the
language can show appears once), and **consistent** (the same names and the same order in every
language, so that two files can be compared side by side).

`examples/example.ts` is the reference sample. Port it; do not invent a new structure.

## File rules

- Name every file `example.<ext>`. Languages whose convention names the file after its class use
  `Example.<ext>` (Java, Kotlin, C#, Groovy). Angular templates use `example.component.html`.
- English, ASCII only. LF line endings. Final newline. Max 120 columns.
- Indentation follows `.editorconfig`: 2 spaces; Python and Java 4 spaces; Go and Godot files use tabs.
- About 40-90 lines for programming languages, 20-60 lines for data, markup and shell files.
- Supplements (`example.tsx` for JSX, `example.component.html` for Angular templates) cover only
  what their base language sample cannot show, and reuse its names (`User`, `Status`).
- The code should be valid for the language (it must not produce red squiggles in VS Code),
  but it does not need to do anything useful.
- Rust and C# samples live in their own project directories, `examples/rust/` (`Cargo.toml`,
  `example.rs`) and `examples/csharp/` (`Example.csproj`, `Example.cs`), so that rust-analyzer and
  the C# extension load them as projects; without a project the language servers send no
  semantic tokens. Keep the project files minimal. After editing either sample, run
  `cargo check` or `dotnet build` in its directory: the only expected warning is the deprecation
  warning.
- The Godot samples share `examples/godot/`: `example.gd` (GDScript), `example.gdshader` (shader)
  and `example.tscn` (scene, which embeds a short shader and script).

## Common skeleton for programming languages

Keep this order and these names. Use the language's naming convention
(`MAX_COUNT` / `MaxCount`, `legacyPrint` / `legacy_print` / `LegacyPrint`, `IPrintable` in C#). Skip an item only
if the language has no equivalent, and do not add constructs that test nothing new.

1. **Block comment** with a URL, 3 lines (regression check: `//` inside a block comment):

   ```text
   /*
    * Block comment: https://example.com/docs
    */
   ```

2. **Module documentation** (only where the language has one: JSDoc `@module`, Python docstring,
   Rust `//!`, Go package comment, PHP file docblock): one sentence with **bold**, *italic* and
   `code`, plus `@see https://example.com` (or the language's equivalent).
3. **Imports**: one import that is used later. Add a wildcard import where the language has one
   (Java `import java.util.*;`).
4. **Constant** `MAX_COUNT = 0xff` (hex literal).
5. **Enum** `Status` with `ACTIVE` and a deprecated `LEGACY` (doc `@deprecated` and, where it
   exists, the deprecation annotation/attribute).
6. **Interface** `Printable<T>` (trait, protocol, abstract class) with one method
   `print(value: T): string` and a doc comment that has `@param value` and `@return`.
7. **Record** `User(id: int, name: string, status: Status)` (record, data class, dataclass,
   struct, type alias).
8. **Decorator / annotation**: use one on the class or a member (built-in where possible).
9. **Base class** `Base` (abstract or empty) where the language has inheritance.
10. **Class** `Example<T>` that extends `Base` and implements `Printable<T>`, with:
    - static constant `VERSION = "1.2.3"`
    - static mutable field `count = 0`
    - private instance field `name`
    - constructor taking `name`: sets the field (`this.name = name`) and increments `count`
    - `print(value)`: a regex `^v?(\d+)\.[0-9a-z]+$` (case-insensitive) tested against
      `VERSION`, a conditional, and a returned string with interpolation (or a `%s`/`{}`
      placeholder) that contains `\n` and the float `1.5e-3` (with the float suffix where the
      language has one: `1.5e-3f`, Rust `1.5e-3_f64`)
    - `legacyPrint(value)`: deprecated (doc tag + annotation), prints `print(value)` with the
      standard library (`console.log`, `System.out.println`, `println!`, `fmt.Println`, ...)
    - static factory `create()` returning `new Example<User>(...)`; it calls a function from the
      import of item 3
11. **Entry point** (`main`, or top-level code): a `// Line comment: https://example.com`,
    a `User` value with `Status.ACTIVE`, `Example.create()`, a `for` loop over `[1, 2, 3]`
    filtered by a lambda/closure that calls `legacyPrint`, and one line that uses a null value
    (`null`/`None`/`nil`), a boolean, a standard library math call and `MAX_COUNT` (plus a BigInt `1n` in TS/JS).

### What this exercises

| Theme feature                          | Where it comes from in the skeleton                          |
| -------------------------------------- | ------------------------------------------------------------ |
| Comment / block comment / doc tags     | items 1, 2, 5, 6, 10, 11                                     |
| Keywords, storage modifiers, operators | everywhere                                                   |
| Class / interface / enum / type names  | items 5-10                                                   |
| Type parameters                        | `Printable<T>`, `Example<T>`                                 |
| Functions and methods                  | items 6, 10, 11                                              |
| Parameters                             | `value`, `name`, lambda parameter                            |
| Properties and member variables        | `this.name`, `User` fields                                   |
| Constants, numbers, enum members       | `MAX_COUNT`, `VERSION`, `0xff`, `1.5e-3`, `Status.ACTIVE`    |
| Strings, escapes, interpolation, regex | item 10 `print`                                              |
| Decorators / annotations               | item 8, deprecation annotations                              |
| Semantic: static (italic)              | `VERSION`, `count`, `create`                                 |
| Semantic: deprecated (strikethrough)   | `LEGACY`, `legacyPrint`                                      |
| Semantic: readonly, defaultLibrary     | `VERSION`, `MAX_COUNT`; `console`, `Math`, `System`          |

## Data, markup and shell files

Use the same data in every file: project `Monokai Kai`, version `1.2.3`, `maxCount` 255,
`ratio` 1.5e-3, homepage `https://example.com`, tags `dark` and `monokai`, and two users
`{ id: 1, name: "Kai", status: "active" }` and `{ id: 2, name: "Legacy", status: null }`.

- **JSON / YAML / TOML / XML / INI / properties / dotenv**: the data above (upper-case keys in
  dotenv). Add comments, anchors, block scalars, tables, dates, entities, CDATA and escapes only
  where the format supports them. The EditorConfig sample is a copy of the repository's settings.
- **HTML / CSS / SCSS**: the HTML uses the classes and ids that the CSS styles (`.card`, `#app`,
  `.card__title`). CSS and SCSS cover the same selectors; SCSS adds variables, nesting, `&`,
  mixins, placeholders, `@use` with a module function, interpolation and control directives.
  HTML includes a custom element, `data-*`/`aria-*` attributes, an entity, a comment and inline
  `<style>`/`<script>`.
- **Markdown**: headings, emphasis, strikethrough, inline code, links, image, lists, task list,
  blockquote, table, fenced code (with and without a language), horizontal rule, inline HTML,
  footnote.
- **Diff**: the output of `git diff` (a changed file with two hunks and a deleted file), then the
  output of `diff -c`, the only format that marks changed lines with `!`. No blank context lines,
  because editors trim their leading space. Check the first part with `git apply --numstat`.
- **Shell (sh / ps1 / bat)**: the same script in each: a `MAX_COUNT` constant, a
  `print_message` function with a defaulted parameter, a `case`/`switch` on the first argument,
  a loop, command substitution, a pipe, a redirect and an exit code.
- **SQL**: a `users` table (`id`, `name`, `status`), insert, select with join, function,
  `WHERE`/`GROUP BY`/`ORDER BY`, update and delete.

## Verification

Open the sample in the Extension Development Host (F5) and run
**Developer: Inspect Editor Tokens and Scopes** on the tokens you are unsure about. Check both the
TextMate scope and the semantic token type. If a token is colored differently from the README
color table, report it instead of changing the sample to hide it.

A construct that exists only to trigger a theme rule must still be ordinary code for the
language. If the current grammar no longer emits the scope that a rule targets, report the rule
instead of adding contrived code.
