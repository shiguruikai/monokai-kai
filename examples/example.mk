# Line comment: https://example.com
MAX_COUNT := 255
VERSION ?= 1.2.3
CC = gcc
CFLAGS += -O2 -Wall
SOURCES := $(wildcard src/*.c)
OBJECTS := $(SOURCES:src/%.c=build/%.o)
export PATH := $(CURDIR)/bin:$(PATH)

include config.mk

ifeq ($(DEBUG),1)
  CFLAGS += -g
else ifdef RELEASE
  CFLAGS += -DNDEBUG
endif

define print_message
@echo "[$(1)] $(2)"
endef

.PHONY: all clean
.DEFAULT_GOAL := all

all: build/example

# Links the object files.
build/example: $(OBJECTS) | build
	$(call print_message,link,$@)
	$(CC) $(CFLAGS) -o $@ $^

build/%.o: src/%.c
	@mkdir -p $(@D)
	$(CC) $(CFLAGS) -DMAX_COUNT=$(MAX_COUNT) \
	  -c $< -o $@

build:
	mkdir -p $@

clean:
	-$(RM) $(OBJECTS)
	@for file in $(SOURCES); do \
	  echo "$$file: $${HOME}"; \
	done
