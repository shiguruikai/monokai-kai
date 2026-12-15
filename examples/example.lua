--[[
  Block comment: https://example.com/docs
]]

--- Sample module for **Monokai Kai** with *italic* and `code` text.
---@see https://example.com

local str = require("string")

local MAX_COUNT <const> = 0xff

---Status of a user.
---@enum Status
local Status = {
  ACTIVE = "active",
  ---@deprecated Use ACTIVE instead.
  LEGACY = "legacy",
}

---A type that can format a value.
---@class Printable<T>
---@field print fun(self: Printable, value: T): string

---An immutable user record.
---@class User
---@field id integer
---@field name string
---@field status? Status

---@class Base
local Base = {}
Base.__index = Base

---@class Example<T>: Base, Printable<T>
---@field private name string
local Example = setmetatable({ VERSION = "1.2.3", count = 0 }, Base)
Example.__index = Example

---@param name string
---@return Example
function Example.new(name)
  local self = setmetatable({}, Example)
  self.name = name
  Example.count = Example.count + 1
  return self
end

---Formats a value.
---@param value User The value to format.
---@return string text The formatted text.
function Example:print(value)
  local label = Example.VERSION:match("^v?(%d+)%.[0-9a-z]+$") and "valid" or 'invalid'
  return string.format("%s: %s (%s, %g)\n", self.name, value.name, label, 1.5e-3)
end

---@deprecated Use `Example.print` instead.
---@param value User
function Example:legacyPrint(value)
  io.write(self:print(value))
end

---@return Example<User>
function Example.create()
  return Example.new(str.lower("Example"))
end

-- Line comment: https://example.com
---@type User
local user = { id = 1, name = "Kai", status = Status.ACTIVE }
local example = Example.create()
for _, id in ipairs({ 1, 2, 3 }) do
  if id % 2 == 0 then
    goto continue
  end
  example:legacyPrint({ id = id, name = user.name, status = user.status })
  ::continue::
end
print(user.status == nil, true, math.max(MAX_COUNT, Example.count), #user.name)
