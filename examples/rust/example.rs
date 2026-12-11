/*
 * Block comment: https://example.com/docs
 */

//! Sample crate for **Monokai Kai** with *italic* and `code` text.
//!
//! See <https://example.com>.

use std::fmt::Debug;
use std::path::Path;
use std::sync::atomic::{AtomicU32, Ordering};

pub const MAX_COUNT: u32 = 0xff;

/// Status of a [`User`].
#[derive(Debug, Clone, Copy, PartialEq)]
pub enum Status {
  Active,
  /// Use [`Status::Active`] instead.
  #[deprecated(note = "use `Status::Active` instead")]
  Legacy,
}

/// A type that can format a value.
pub trait Printable<T> {
  /// Formats a value.
  ///
  /// * `value` - The value to format.
  ///
  /// Returns the formatted text.
  fn print(&self, value: T) -> String;
}

/// An immutable user record.
#[derive(Debug, Clone)]
pub struct User {
  pub id: u32,
  pub name: String,
  pub status: Option<Status>,
}

static COUNT: AtomicU32 = AtomicU32::new(0);

pub struct Example {
  name: String,
}

impl Example {
  pub const VERSION: &'static str = "1.2.3";

  pub fn new(name: &str) -> Self {
    COUNT.fetch_add(1, Ordering::Relaxed);
    Self { name: name.to_string() }
  }

  #[deprecated(note = "use `Printable::print` instead")]
  pub fn legacy_print<T: Debug>(&self, value: T) {
    println!("{}", self.print(value));
  }

  pub fn create() -> Self {
    Self::new(Path::new("/tmp/example").to_str().unwrap_or_default())
  }
}

impl<T: Debug> Printable<T> for Example {
  fn print(&self, value: T) -> String {
    let label = if Self::VERSION.starts_with('1') { "valid" } else { "invalid" };
    format!("{}: {value:?} ({label}, {})\n", self.name, 1.5e-3_f64)
  }
}

fn main() {
  // Line comment: https://example.com
  let user = User { id: 1, name: String::from("Kai"), status: Some(Status::Active) };
  let example = Example::create();
  for id in [1, 2, 3].into_iter().filter(|n| n % 2 != 0) {
    example.legacy_print(User { id, ..user.clone() });
  }
  println!("{:?} {} {}", None::<User>, true, MAX_COUNT.max(COUNT.load(Ordering::Relaxed)));
}
