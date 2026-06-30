<template>
  <CurvedImage
    class="get-seen-webgl"
    src="/user-content/ppt-slides/slide-02.png"
    :width="6.2"
    :height="3.49"
    :radius="8"
    :rotation="[0.18, -0.3, -0.08]"
    :position="[0, 0, 0]"
    :wave="0.08"
  />
</template>

<script setup>
import CurvedImage from "./CurvedImage.vue";
</script>
