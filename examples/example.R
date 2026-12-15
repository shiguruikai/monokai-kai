#' Sample module for **Monokai Kai** with *italic* and `code` text.
#'
#' @seealso <https://example.com>
NULL

library(stats)

MAX_COUNT <- 0xff
VERSION <- "1.2.3"

# Status of a user.
Status <- c(ACTIVE = "active", LEGACY = "legacy")

#' Creates a user record.
#'
#' @param id The ID of the user.
#' @param name The name of the user.
#' @param status The status of the user.
#' @return A `User` object.
new_user <- function(id, name, status = Status[["ACTIVE"]]) {
  stopifnot(is.numeric(id), is.character(name))
  structure(list(id = id, name = name, status = status), class = "User")
}

#' Formats a value.
#'
#' @param value The value to format.
#' @param ... Further arguments.
#' @return The formatted text.
#' @export
format_value <- function(value, ...) UseMethod("format_value")

#' @rdname format_value
#' @export
format_value.User <- function(value, ratio = 1.5e-3, ...) {
  label <- if (grepl("^v?(\\d+)\\.[0-9a-z]+$", VERSION)) "valid" else 'invalid'
  sprintf("%s: %s (%s, %.4f)\n", value$name, value$status, label, ratio)
}

# Abstract base class.
Base <- setRefClass("Base")

Example <- setRefClass(
  "Example",
  contains = "Base",
  fields = list(name = "character", count = "numeric"),
  methods = list(
    legacy_print = function(value) {
      .Deprecated("format_value")
      count <<- count + 1L
      cat(format_value(value))
      invisible(.self)
    }
  )
)

create <- function(path = r"(C:\tmp\example)") {
  Example$new(name = basename(path), count = 0)
}

# Line comment: https://example.com
user <- new_user(id = 1L, name = "Kai")
example <- create()
for (id in Filter(function(n) n %% 2 != 0, 1:3)) {
  if (id > 2 && !is.null(user$name)) next
  user$id <- id
  example$legacy_print(user)
}

users <- data.frame(id = c(1, 2, NA), `full name` = LETTERS[1:3], check.names = FALSE)
users |>
  subset(id %in% c(1, 2) | is.na(id), select = "full name") |>
  utils::head(n = 2) |>
  print()

model <- lm(mpg ~ wt, data = mtcars)
square <- \(x) x^2
print(c(square(3), sqrt(MAX_COUNT), stats::median(mtcars$mpg), pi, Inf))
print(coef(model)[["wt"]] < 0 || identical(example$count, 2))
