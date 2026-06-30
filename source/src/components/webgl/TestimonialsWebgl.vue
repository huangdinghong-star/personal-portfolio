<template>
  <div class="testimonials-webgl">
    <CurvedImage
      v-for="(item, index) in reviews"
      :key="item"
      :src="item"
      :width="4.4"
      :height="2.48"
      :radius="7"
      :rotation="[0.12, -0.35 + index * 0.25, -0.04 + index * 0.02]"
      :position="[(index - 1) * 2.4, (index % 2) * 0.35, -index * 0.2]"
      :wave="0.05"
    />
  </div>
</template>

<script setup>
import CurvedImage from "./CurvedImage.vue";

const reviews = [
  "/user-content/ppt-slides/slide-04.png",
  "/user-content/ppt-slides/slide-05.png",
  "/user-content/ppt-slides/slide-06.png",
];
</script>
