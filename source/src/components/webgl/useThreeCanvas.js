import { onBeforeUnmount, onMounted, ref } from "vue";
import * as THREE from "three";

export function useThreeCanvas(setupScene, options = {}) {
  const el = ref(null);
  let renderer;
  let frame = 0;
  let cleanup = () => {};
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, active: false };

  onMounted(() => {
    const container = el.value;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(options.fov || 28, 1, 0.1, 300);
    camera.position.set(...(options.cameraPosition || [0, 0, 8]));

    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const api = setupScene({ THREE, scene, camera, renderer, container, pointer }) || {};
    cleanup = api.cleanup || cleanup;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, rect.width);
      const height = Math.max(1, rect.height);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      api.resize?.({ width, height });
    };

    const updatePointer = (event) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.targetX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.targetY = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.active = true;
    };

    const leavePointer = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
      pointer.active = false;
    };

    const tick = (time) => {
      frame = requestAnimationFrame(tick);
      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;
      api.update?.(time * 0.001, pointer);
      renderer.render(scene, camera);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", updatePointer, { passive: true });
    window.addEventListener("pointerleave", leavePointer);
    frame = requestAnimationFrame(tick);
    cleanup = ((previous) => () => {
      previous();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", updatePointer);
      window.removeEventListener("pointerleave", leavePointer);
    })(cleanup);
  });

  onBeforeUnmount(() => {
    cancelAnimationFrame(frame);
    cleanup();
    renderer?.dispose();
    renderer?.domElement?.remove();
  });

  return el;
}
