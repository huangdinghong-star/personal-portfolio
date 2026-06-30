<template>
  <div ref="el" class="webgl"></div>
</template>

<script setup>
import { computed } from "vue";
import { useThreeCanvas } from "./useThreeCanvas";

const props = defineProps({
  src: { type: String, required: true },
  width: { type: Number, default: 6 },
  height: { type: Number, default: 3.4 },
  radius: { type: Number, default: 7 },
  rotation: { type: Array, default: () => [0.1, 0.55, -0.03] },
  position: { type: Array, default: () => [0, 0, 0] },
  wave: { type: Number, default: 0.2 },
});

const key = computed(() => props.src);

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

const el = useThreeCanvas(({ THREE, scene, camera, container }) => {
  camera.position.set(0, 0, 10);
  const loader = new THREE.TextureLoader();
  const texture = loader.load(key.value);
  texture.colorSpace = THREE.SRGBColorSpace;
  const geometry = new THREE.PlaneGeometry(props.width, props.height, 48, 24);
  const positions = geometry.attributes.position;
  const base = [];
  for (let i = 0; i < positions.count; i += 1) {
    const x = positions.getX(i);
    const y = positions.getY(i);
    const normalized = x / (props.width / 2);
    const z = Math.cos(normalized * Math.PI * 0.5) * props.radius - props.radius;
    positions.setZ(i, z);
    base.push({ x, y, z, nx: normalized, ny: y / (props.height / 2) });
  }
  positions.needsUpdate = true;
  geometry.computeVertexNormals();
  const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, opacity: 0, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...props.position);
  mesh.rotation.set(...props.rotation);
  scene.add(mesh);

  return {
    update(time, pointer) {
      const rect = container.getBoundingClientRect();
      const progress = clamp(1 - (rect.top - window.innerHeight * 0.22) / (window.innerHeight + rect.height * 0.55));
      const eased = 1 - Math.pow(1 - progress, 3);

      material.opacity = clamp(eased * 1.15);
      mesh.rotation.y = props.rotation[1] + Math.sin(time * 0.7) * props.wave + pointer.x * 0.12 * eased;
      mesh.rotation.x = props.rotation[0] - pointer.y * 0.05 * eased;
      mesh.position.y = props.position[1] + Math.sin(time * 0.9) * props.wave * 0.55 + (1 - eased) * -1.4;
      camera.position.x += (pointer.x * 0.35 - camera.position.x) * 0.045;
      camera.position.y += (pointer.y * 0.22 - camera.position.y) * 0.045;
      camera.lookAt(0, 0, 0);

      for (let i = 0; i < positions.count; i += 1) {
        const point = base[i];
        const dx = point.nx - pointer.x;
        const dy = point.ny - pointer.y;
        const bubble = Math.exp(-(dx * dx + dy * dy) * 2.7) * (pointer.active ? 0.36 : 0.12);
        const ripple = Math.sin(time * 1.8 + point.nx * 2.8 + point.ny * 1.4) * props.wave * 0.08;
        positions.setZ(i, point.z + bubble + ripple + (1 - eased) * -0.45);
      }
      positions.needsUpdate = true;
    },
  };
});
</script>
