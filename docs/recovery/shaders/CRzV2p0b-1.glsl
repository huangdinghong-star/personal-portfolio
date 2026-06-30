#ifndef PI
#define PI 3.141592653589
#endif

uniform float progress;
uniform float progressScale;
uniform float offset;
uniform float radius;
varying vec2 vUv;

#define HEIGHT 1.0

void main() {
    vUv = uv;

    float angle = HEIGHT / radius;
    float anglePoint = angle * (uv.y - 0.5) * 2.0 + offset + progress * progressScale;
    float z = cos(anglePoint) * radius;
    float y = sin(anglePoint) * radius;

    vec4 bentPosition = vec4(position.x, y, z, 1.0);

    gl_Position = projectionMatrix * modelViewMatrix * bentPosition;
}
