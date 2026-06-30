<template>
  <div ref="el" class="webgl webgl--hero"></div>
</template>

<script setup>
import { useThreeCanvas } from "./useThreeCanvas";

const cards = [
  { title: "Poster", subtitle: "Advertising Design", image: "/user-content/ppt-media/image5.jpeg", accent: "#e9442f" },
  { title: "SANFU", subtitle: "Life Proposal", image: "/user-content/ppt-media/image8.jpeg", accent: "#ff6a32" },
  { title: "Peony", subtitle: "Typography Study", image: "/user-content/ppt-media/image11.jpeg", accent: "#f7e2d7" },
  { title: "Layout", subtitle: "Card System", image: "/user-content/ppt-media/image12.jpeg", accent: "#d42121" },
  { title: "Almond", subtitle: "Package Poster", image: "/user-content/ppt-media/image13.jpeg", accent: "#f5c13b" },
  { title: "Food", subtitle: "Poster Illustration", image: "/user-content/ppt-media/image6.jpeg", accent: "#f08d4f" },
  { title: "Breakfast", subtitle: "Character Poster", image: "/user-content/ppt-media/image7.jpeg", accent: "#f7d59c" },
  { title: "Motion", subtitle: "Life Series", image: "/user-content/ppt-media/image9.jpeg", accent: "#4b80df" },
];

const makeCardTexture = (THREE, item) => {
  const canvas = document.createElement("canvas");
  canvas.width = 720;
  canvas.height = 1040;
  const ctx = canvas.getContext("2d");

  const drawBase = () => {
    ctx.fillStyle = "#050505";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "rgba(255,255,255,.18)";
    ctx.lineWidth = 2;
    ctx.strokeRect(34, 34, canvas.width - 68, canvas.height - 68);

    ctx.fillStyle = "#fff";
    ctx.font = "700 68px Arial Narrow, Impact, sans-serif";
    ctx.fillText(item.title, 58, 116);
    ctx.font = "500 34px Arial Narrow, sans-serif";
    ctx.fillText(item.subtitle, 58, 165);

    ctx.fillStyle = item.accent;
    ctx.fillRect(414, 670, 178, 178);
    ctx.fillStyle = "#fff";
    ctx.font = "700 30px Arial Narrow, sans-serif";
    ctx.fillText("PPT", 454, 760);

    ctx.fillStyle = "#fff";
    ctx.fillRect(58, 875, 210, 26);
    ctx.fillStyle = "#111";
    ctx.font = "700 18px Arial Narrow, sans-serif";
    ctx.fillText("HUANG DINGHONG", 72, 894);
  };

  drawBase();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  const image = new Image();
  image.crossOrigin = "anonymous";
  image.onload = () => {
    drawBase();
    ctx.save();
    ctx.beginPath();
    ctx.rect(58, 235, 386, 555);
    ctx.clip();
    const scale = Math.max(386 / image.width, 555 / image.height);
    const width = image.width * scale;
    const height = image.height * scale;
    ctx.drawImage(image, 58 + (386 - width) / 2, 235 + (555 - height) / 2, width, height);
    ctx.restore();
    texture.needsUpdate = true;
  };
  image.src = item.image;
  return texture;
};

const el = useThreeCanvas(({ THREE, scene, camera }) => {
  camera.position.set(0, -1.15, 31);
  camera.rotation.x = -0.055;
  const group = new THREE.Group();
  group.rotation.z = -0.06;
  group.rotation.x = -0.08;
  group.position.set(0.55, -2.05, 0);
  scene.add(group);

  const radius = 8.9;
  const meshes = cards.map((item, index) => {
    const texture = makeCardTexture(THREE, item);
    const geometry = new THREE.PlaneGeometry(4.75, 6.8, 16, 2);
    const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, opacity: 1, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(geometry, material);
    const angle = (index / cards.length) * Math.PI * 2;
    mesh.position.set(Math.sin(angle) * radius, Math.sin(index * 1.7) * 0.72, Math.cos(angle) * radius);
    mesh.rotation.y = angle + Math.PI;
    mesh.rotation.z = Math.sin(index) * 0.08;
    group.add(mesh);
    return { mesh, material, angle, y: mesh.position.y, rz: mesh.rotation.z };
  });

  return {
    update(time, pointer) {
      const scroll = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
      const spin = time * 0.34 + pointer.x * 0.36 + scroll * 0.8;
      group.rotation.x += (-0.08 + pointer.y * 0.08 - group.rotation.x) * 0.045;
      group.rotation.z += (-0.06 + pointer.x * 0.025 - group.rotation.z) * 0.04;
      group.position.x += (0.55 + pointer.x * 0.8 - group.position.x) * 0.04;
      group.position.y += (-2.05 - scroll * 1.45 - group.position.y) * 0.04;
      meshes.forEach((item, index) => {
        const angle = item.angle + spin;
        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * radius;
        const front = (Math.cos(angle) + 1) * 0.5;
        item.mesh.position.set(x, item.y + Math.sin(time * 0.9 + index) * 0.28, z);
        item.mesh.rotation.y = angle + Math.PI;
        item.mesh.rotation.z = item.rz + Math.sin(time * 0.55 + index) * 0.035;
        item.mesh.scale.setScalar(0.72 + front * 0.42);
        item.material.opacity = 0.3 + front * 0.7;
        item.mesh.renderOrder = Math.round(front * 100);
      });
    },
  };
}, { fov: 28 });
</script>
