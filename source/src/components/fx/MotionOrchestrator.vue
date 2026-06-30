<template>
  <div class="motion-layer" aria-hidden="true">
    <div class="motion-layer__progress" />
    <div class="motion-layer__cursor" />
    <div class="motion-layer__orb motion-layer__orb--a" />
    <div class="motion-layer__orb motion-layer__orb--b" />
    <div class="motion-layer__grain" />
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted } from "vue";

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

onMounted(() => {
  const root = document.documentElement;
  const sections = Array.from(document.querySelectorAll(".section"));
  let raf = 0;
  let mouseX = window.innerWidth * 0.5;
  let mouseY = window.innerHeight * 0.5;
  let cursorX = mouseX;
  let cursorY = mouseY;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => entry.target.classList.toggle("is-inview", entry.isIntersecting));
    },
    { rootMargin: "-12% 0px -18% 0px", threshold: 0.08 },
  );
  sections.forEach((section) => observer.observe(section));

  const onPointerMove = (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    root.style.setProperty("--pointer-x", `${event.clientX}px`);
    root.style.setProperty("--pointer-y", `${event.clientY}px`);
  };

  const update = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pageProgress = clamp(window.scrollY / maxScroll);
    root.style.setProperty("--page-progress", pageProgress.toFixed(4));

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      const progress = clamp((window.innerHeight - rect.top) / (window.innerHeight + rect.height));
      section.style.setProperty("--section-progress", progress.toFixed(4));
    });

    cursorX += (mouseX - cursorX) * 0.12;
    cursorY += (mouseY - cursorY) * 0.12;
    root.style.setProperty("--cursor-x", `${cursorX}px`);
    root.style.setProperty("--cursor-y", `${cursorY}px`);
    raf = requestAnimationFrame(update);
  };

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  raf = requestAnimationFrame(update);

  onBeforeUnmount(() => {
    cancelAnimationFrame(raf);
    window.removeEventListener("pointermove", onPointerMove);
    observer.disconnect();
  });
});
</script>
