@tool
class_name Example
extends Node
## Sample class for [b]Monokai Kai[/b] with [i]italic[/i] and [code]code[/code] text.
##
## @tutorial: https://example.com

## Emitted after a value is printed.
signal printed(text: String)

## Status of a [User].
enum Status {
	ACTIVE,
	## @deprecated: Use [constant ACTIVE] instead.
	LEGACY,
}

const MAX_COUNT = 0xff
const VERSION = "1.2.3"

static var count := 0

@export_range(0, 10) var level := 1:
	set(value):
		level = value
@onready var _label: Label = $Label
var _name: String


## An immutable user record.
class User:
	var id: int
	var name: String
	var status: Status


	func _init(p_id: int, p_name: String, p_status := Status.ACTIVE) -> void:
		id = p_id
		name = p_name
		status = p_status


func _init(p_name := "example") -> void:
	self._name = p_name
	count += 1


#region Printing
## Formats a value.
func print_value(value: Variant) -> String:
	var regex := RegEx.create_from_string("(?i)^v?(\\d+)\\.[0-9a-z]+$")
	var label := "valid" if regex.search(VERSION) else "invalid"
	return "%s: %s (%s, %s)\n" % [_name, value, label, 1.5e-3]


## @deprecated: Use [method print_value] instead.
func legacy_print(value: Variant) -> void:
	var text := print_value(value)
	if _label:
		_label.text = text
	printed.emit(text)
	print(text)
#endregion


static func create() -> Example:
	return Example.new("Example".to_snake_case())


func _ready() -> void:
	# Line comment: https://example.com
	var user_class = User
	var user: User = user_class.new(1, "Kai", Status.ACTIVE)
	var example := Example.create()
	for id: int in [1, 2, 3].filter(func(n: int) -> bool: return n % 2 != 0):
		example.legacy_print(User.new(id, user.name))
	match user.status:
		Status.ACTIVE when Input.is_action_pressed(&"ui_accept"):
			await get_tree().process_frame
		_:
			pass
	print(user.name.to_upper() if user else null, maxi(MAX_COUNT, count), has_node(^"Label"), true)
	example.queue_free()
