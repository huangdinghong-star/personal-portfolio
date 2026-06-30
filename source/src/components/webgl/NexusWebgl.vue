<template>
  <div class="nexus-webgl">
    <CurvedImage
      src="/user-content/ppt-slides/slide-04.png"
      :width="4.6"
      :height="2.59"
      :radius="5"
      :rotation="[0.05, 0.95, 0.12]"
      :position="[-1.3, -0.2, 0]"
      :wave="0.14"
    />
    <CurvedImage
      src="/user-content/ppt-slides/slide-05.png"
      :width="4.6"
      :height="2.59"
      :radius="5"
      :rotation="[0.08, -0.9, -0.16]"
      :position="[1.2, 0.5, -0.6]"
      :wave="0.12"
    />
  </div>
</template>

<script setup>
import CurvedImage from "./CurvedImage.vue";
</script>
