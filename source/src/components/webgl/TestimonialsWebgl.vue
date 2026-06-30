<template>
  <div class="testimonials-webgl">
    <CurvedImage
      v-for="(item, index) in reviews"
      :key="item"
      :src="item"
      :width="4.2"
      :height="2.1"
      :radius="7"
      :rotation="[0.12, -0.35 + index * 0.25, -0.04 + index * 0.02]"
      :position="[(index - 1) * 2.4, (index % 2) * 0.35, -index * 0.2]"
      :wave="0.05"
    />
  </div>
</template>

<script setup>
import CurvedImage from "./CurvedImage.vue";

const reviews = [1, 2, 3].map((index) => `/_ipx/v_1781268325088&w_2920&f_avif/images/landing/9.testimonials/Review-${index}.png`);
</script>
