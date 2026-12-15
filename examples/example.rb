=begin
Block comment: https://example.com/docs
=end

# Sample module for **Monokai Kai** with *italic* and `code` text.
# @see https://example.com

require "pathname"

MAX_COUNT = 0xff

# Status of a user.
module Status
  ACTIVE = :active
  # @deprecated Use {ACTIVE} instead.
  LEGACY = :legacy
  deprecate_constant :LEGACY
end

# A type that can format a value.
module Printable
  # Formats a value.
  #
  # @param value [User] The value to format.
  # @return [String] The formatted text.
  def print(value)
    raise NotImplementedError
  end
end

# An immutable user record.
User = Data.define(:id, :name, :status)

# Abstract base class.
class Base
end

class Example < Base
  include Printable

  VERSION = "1.2.3"
  @@count = 0

  attr_reader :name

  def self.count = @@count

  # @param name [String]
  def initialize(name)
    super()
    @name = name
    @@count += 1
  end

  def print(value)
    label = VERSION.match?(/^v?(\d+)\.[0-9a-z]+$/i) ? "valid" : 'invalid'
    "#{@name}: #{value.name} (#{label}, #{1.5e-3})\n"
  end

  # @deprecated Use {#print} instead.
  # @param value [User]
  def legacy_print(value)
    puts print(value)
  end

  # @return [Example]
  def self.create(path: "/tmp/example")
    new(Pathname.new(path).basename.to_s)
  end
end

if __FILE__ == $0
  # Line comment: https://example.com
  user = User.new(id: 1, name: "Kai", status: Status::ACTIVE)
  example = Example.create
  [1, 2, 3].select { |n| n % 2 != 0 }.each do |id|
    example.legacy_print(user.with(id: id))
  end
  puts user.status == nil, true, Math.sqrt(MAX_COUNT), Example.count
end
