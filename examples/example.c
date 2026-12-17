/*
 * Block comment: https://example.com/docs
 */
#include <math.h>
#include <stdbool.h>
#include <stdio.h>
#include <string.h>

#define MAX_COUNT 0xff
#define IS_ODD(n) ((n) % 2 != 0)

/** Status of a User. */
typedef enum Status {
  STATUS_ACTIVE,
  /** @deprecated Use STATUS_ACTIVE instead. */
  STATUS_LEGACY,
} Status;

/** A function that formats a value. */
typedef int (*Printable)(const void *value, char *text, size_t size);

/** An immutable user record. */
typedef struct User {
  int id;
  const char *name;
  Status status;
} User;

/** Sample type for **Monokai Kai** with *italic* and `code` text. */
struct Example {
  const char *name;
  Printable print;
};

static const char *const VERSION = "1.2.3";
static unsigned int count = 0;

/**
 * Formats a value.
 * @param value The value to format.
 * @param text The buffer for the formatted text.
 * @return The length of the formatted text.
 */
static int print(const void *value, char *text, size_t size) {
  const User *user = value;
  const char *label = strchr(VERSION, '.') != NULL ? "valid" : "invalid";
  return snprintf(text, size, "%s: %d (%s, %g)\n", user->name, user->id, label, 1.5e-3f);
}

/** @deprecated Use print() instead. */
static void legacyPrint(const struct Example *example, const User *value) {
  char text[MAX_COUNT];
  if (example->print(value, text, sizeof(text)) > 0) {
    fputs(text, stdout);
  }
}

static struct Example create(void) {
  count++;
  return (struct Example){.name = "Example", .print = print};
}

int main(void) {
  // Line comment: https://example.com
  const User user = {.id = 1, .name = "Kai", .status = STATUS_ACTIVE};
  const struct Example example = create();
  for (int id = 1; id <= 3; id++) {
    if (IS_ODD(id)) {
      legacyPrint(&example, &(User){.id = id, .name = user.name, .status = user.status});
    }
  }
  switch (user.status) {
    case STATUS_ACTIVE: break;
    default: break;
  }
  printf("%s %d %g\n", example.name, user.status == STATUS_ACTIVE && true, fmax(MAX_COUNT, (double)count));
  return 0;
}
