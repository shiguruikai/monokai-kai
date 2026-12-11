/*
 * Block comment: https://example.com/docs
 */

// Package main is a sample for **Monokai Kai** with *italic* and `code` text.
//
// See https://example.com.
package main

import (
	"fmt"
	"math"
	"path"
	"regexp"
	"slices"
)

const MaxCount = 0xff

// Status is the status of a [User].
type Status int

const (
	StatusActive Status = iota
	// Deprecated: Use StatusActive instead.
	StatusLegacy
)

// Printable is a type that can format a value.
type Printable[T any] interface {
	// Print formats value and returns the formatted text.
	Print(value T) string
}

// User is an immutable user record.
type User struct {
	ID     int     `json:"id"`
	Name   string  `json:"name"`
	Status *Status `json:"status,omitempty"`
}

type Base struct{}

const Version = "1.2.3"

var count = 0

type Example[T any] struct {
	Base
	name string
}

var _ Printable[User] = (*Example[User])(nil)

func NewExample[T any](name string) *Example[T] {
	count++
	return &Example[T]{name: name}
}

func (e *Example[T]) Print(value T) string {
	pattern := regexp.MustCompile(`(?i)^v?(\d+)\.[0-9a-z]+$`)
	label := "invalid"
	if pattern.MatchString(Version) {
		label = "valid"
	}
	return fmt.Sprintf("%s: %v (%s, %g)\n", e.name, value, label, 1.5e-3)
}

// LegacyPrint prints value.
//
// Deprecated: Use [Example.Print] instead.
func (e *Example[T]) LegacyPrint(value T) {
	fmt.Println(e.Print(value))
}

func Create() *Example[User] {
	return NewExample[User](path.Base("/tmp/example"))
}

func main() {
	// Line comment: https://example.com
	active := StatusActive
	user := User{ID: 1, Name: "Kai", Status: &active}
	example := Create()
	for _, id := range slices.DeleteFunc([]int{1, 2, 3}, func(n int) bool { return n%2 == 0 }) {
		example.LegacyPrint(User{ID: id, Name: user.Name, Status: user.Status})
	}
	fmt.Println(user.Status == nil, true, math.Max(MaxCount, float64(count)))
}
