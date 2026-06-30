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

const el = useThreeCanvas(({ THREE, scene, camera }) => {
  camera.position.set(0, 0, 10);
  const loader = new THREE.TextureLoader();
  const texture = loader.load(key.value);
  texture.colorSpace = THREE.SRGBColorSpace;
  const geometry = new THREE.PlaneGeometry(props.width, props.height, 48, 24);
  const positions = geometry.attributes.position;
  for (let i = 0; i < positions.count; i += 1) {
    const x = positions.getX(i);
    const normalized = x / (props.width / 2);
    positions.setZ(i, Math.cos(normalized * Math.PI * 0.5) * props.radius - props.radius);
  }
  positions.needsUpdate = true;
  geometry.computeVertexNormals();
  const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...props.position);
  mesh.rotation.set(...props.rotation);
  scene.add(mesh);

  return {
    update(time) {
      mesh.rotation.y = props.rotation[1] + Math.sin(time * 0.7) * props.wave;
      mesh.position.y = props.position[1] + Math.sin(time * 0.9) * props.wave * 0.55;
    },
  };
});
</script>
