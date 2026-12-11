#!/usr/bin/env bash
# Line comment: https://example.com
set -euo pipefail

readonly MAX_COUNT=255
log_file="${TMPDIR:-/tmp}/example.log"

# Prints a timestamped message and appends it to the log file.
print_message() {
  local message="${1:-Monokai Kai}"
  local line="[$(date +%H:%M:%S)] ${message}"
  echo "$line"
  echo "$line" >> "$log_file"
}

if [[ $# -eq 0 ]]; then
  cat <<EOF >&2
Usage: $0 {start|stop} [name...]
EOF
  exit 1
fi

case "$1" in
  start)
    shift
    for name in "$@"; do
      print_message "Hello, ${name} (max: $MAX_COUNT)"
    done
    ;;
  stop)
    print_message
    sort "$log_file" | uniq -c
    ;;
  *)
    echo "Unknown command: $1" >&2
    exit 2
    ;;
esac
echo "Exit code: $?"
