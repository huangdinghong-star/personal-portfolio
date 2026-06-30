<template>
  <div ref="el" class="webgl webgl--hero"></div>
</template>

<script setup>
import { useThreeCanvas } from "./useThreeCanvas";

const cards = [
  "/user-content/ppt-media/image5.jpeg",
  "/user-content/ppt-media/image8.jpeg",
  "/user-content/ppt-media/image11.jpeg",
  "/user-content/ppt-media/image12.jpeg",
  "/user-content/ppt-media/image13.jpeg",
];

const el = useThreeCanvas(({ THREE, scene, camera }) => {
  camera.position.set(0, -2, 54);
  camera.rotation.x = -0.12;
  const group = new THREE.Group();
  group.rotation.z = -0.28;
  group.rotation.x = -0.2;
  group.position.set(0, -2.8, 0);
  scene.add(group);

  const loader = new THREE.TextureLoader();
  const layout = [
    [-10.5, -1.2, -3.5, -0.58, 0.72],
    [-4.8, -0.4, 0, -0.38, 0.32],
    [1.4, 0.2, 0.8, -0.22, -0.08],
    [7.2, 0.4, -0.6, -0.08, -0.46],
    [13.2, -0.2, -3.5, 0.12, -0.82],
  ];
  const meshes = cards.map((src, index) => {
    const texture = loader.load(src);
    texture.colorSpace = THREE.SRGBColorSpace;
    const geometry = new THREE.PlaneGeometry(4.3, 6.1, 12, 1);
    const material = new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(geometry, material);
    const [x, y, z, rz, ry] = layout[index];
    mesh.position.set(x, y, z);
    mesh.rotation.y = ry;
    mesh.rotation.z = rz;
    group.add(mesh);
    return { mesh, base: layout[index] };
  });

  return {
    update(time, pointer) {
      const scroll = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
      group.rotation.y += (pointer.x * 0.1 - group.rotation.y) * 0.045;
      group.rotation.x += (-0.2 + pointer.y * 0.06 - group.rotation.x) * 0.045;
      group.position.y += (-2.8 - scroll * 2.2 - group.position.y) * 0.04;
      meshes.forEach((item, index) => {
        const [x, y, z, rz, ry] = item.base;
        const drift = scroll * (index - 2) * 0.35;
        item.mesh.position.set(x + drift + Math.sin(time * 0.45 + index) * 0.2, y + Math.sin(time * 0.7 + index) * 0.18, z);
        item.mesh.rotation.y = ry + Math.sin(time * 0.45 + index) * 0.05 + pointer.x * 0.04;
        item.mesh.rotation.z = rz + Math.sin(time * 0.35 + index) * 0.02;
        item.mesh.renderOrder = index;
      });
    },
  };
}, { fov: 28 });
</script>
