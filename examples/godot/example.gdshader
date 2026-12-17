/*
 * Block comment: https://example.com/docs
 */
shader_type canvas_item;
render_mode unshaded, blend_mix;

const int MAX_COUNT = 0xff;

struct Wave {
	float speed;
	vec2 offset;
};

uniform vec4 tint : source_color = vec4(1.0, 0.38, 0.53, 1.0);
uniform float ratio : hint_range(0.0, 1.0) = 1.5e-3;
uniform sampler2D noise : filter_linear_mipmap, repeat_enable;
uniform bool enabled = true;

varying vec2 world_uv;

// Line comment: https://example.com
float wave(Wave value, float time) {
	return sin(time * value.speed + PI) * 0.5 + 0.5;
}

void vertex() {
	world_uv = (MODEL_MATRIX * vec4(VERTEX, 0.0, 1.0)).xy;
}

void fragment() {
	Wave value = Wave(2.0, vec2(0.0));
	vec4 color = texture(TEXTURE, UV) * texture(noise, world_uv).r * tint;
	for (int i = 0; i < MAX_COUNT; i++) {
		if (enabled && color.a < ratio) {
			discard;
		}
	}
	COLOR = vec4(color.rgb * wave(value, TIME), color.a);
}
