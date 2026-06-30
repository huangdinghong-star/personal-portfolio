import { onBeforeUnmount, onMounted, ref } from "vue";
import * as THREE from "three";

export function useThreeCanvas(setupScene, options = {}) {
  const el = ref(null);
  let renderer;
  let frame = 0;
  let cleanup = () => {};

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

    const api = setupScene({ THREE, scene, camera, renderer, container }) || {};
    cleanup = api.cleanup || cleanup;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, rect.width);
      const height = Math.max(1, rect.height);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const tick = (time) => {
      frame = requestAnimationFrame(tick);
      api.update?.(time * 0.001);
      renderer.render(scene, camera);
    };

    resize();
    window.addEventListener("resize", resize);
    frame = requestAnimationFrame(tick);
    cleanup = ((previous) => () => {
      previous();
      window.removeEventListener("resize", resize);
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
