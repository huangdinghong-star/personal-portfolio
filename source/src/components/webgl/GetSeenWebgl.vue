<template>
  <CurvedImage
    class="get-seen-webgl"
    src="/images/landing/2.get-seen/image.png"
    :width="6"
    :height="3.72"
    :radius="8"
    :rotation="[0.18, -0.3, -0.08]"
    :position="[0, 0, 0]"
    :wave="0.08"
  />
</template>

<script setup>
import CurvedImage from "./CurvedImage.vue";
</script>
