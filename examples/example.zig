//! Sample module for **Monokai Kai** with *italic* and `code` text.
//!
//! See https://example.com

const std = @import("std");
const assert = std.debug.assert;

pub const max_count: u32 = 0xff;

const banner =
    \\Monokai Kai
    \\  A multiline string.
;

/// Status of a `User`.
pub const Status = enum(u8) {
    active,
    /// Deprecated: use `active` instead.
    legacy = 2,

    pub fn isActive(self: Status) bool {
        return self == .active;
    }
};

/// An immutable user record.
pub const User = struct {
    id: u32,
    name: []const u8,
    status: ?Status = null,
};

const Value = union(enum) {
    int: i64,
    text: []const u8,
    none,
};

/// Errors returned by `Example.create`.
pub const CreateError = error{ EmptyName, TooLong };

/// Returns a type that can format a value.
pub fn Example(comptime T: type) type {
    return struct {
        const Self = @This();
        pub const version = "1.2.3";
        var count: usize = 0;

        name: []const u8,

        pub fn create(name: []const u8) CreateError!Self {
            if (name.len == 0) return error.EmptyName;
            if (name.len > max_count) return CreateError.TooLong;
            count += 1;
            return .{ .name = name };
        }

        /// Formats a value into the buffer.
        pub fn print(self: *const Self, buffer: []u8, value: T) ![]u8 {
            const label = if (std.mem.startsWith(u8, version, "1")) "valid" else "invalid";
            return std.fmt.bufPrint(buffer, "{s}: {any} ({s}, {d})\n", .{ self.name, value, label, 1.5e-3 });
        }
    };
}

pub fn main() !void {
    // Line comment: https://example.com
    const user: User = .{ .id = 1, .name = "Kai", .status = .active };
    const example = try Example(User).create("example");
    defer std.debug.print("{s}\n", .{banner});

    var buffer: [256]u8 = undefined;
    for ([_]u32{ 1, 2, 3 }, 0..) |id, index| {
        if (id % 2 == 0 and index > 0) continue;
        const text: []const u8 = example.print(&buffer, .{ .id = id, .name = user.name }) catch |err| switch (err) {
            error.NoSpaceLeft => "too long",
        };
        std.debug.print("{s}", .{text});
    }

    var i: usize = 0;
    const root = outer: while (i < max_count) : (i += 1) {
        if (i * i >= 64) break :outer i;
    } else 0;
    assert(root == 8);

    const value: Value = .{ .int = -42 };
    switch (value) {
        .int => |n| std.debug.print("{d} {c}\n", .{ @abs(n), 'K' }),
        .text => |text| std.debug.print("{s}\n", .{text}),
        .none => {},
    }
    const status = user.status orelse unreachable;
    std.debug.print("{t} {}\n", .{ status, status.isActive() or false });
}

test "create rejects an empty name" {
    try std.testing.expectError(error.EmptyName, Example(u8).create(""));
}
