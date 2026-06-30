<template>
  <div class="nexus-webgl">
    <CurvedImage
      src="/_ipx/v_1781268325088&w_1170&f_avif/images/landing/3.nexus/card-1.png"
      :width="4.2"
      :height="4.2"
      :radius="5"
      :rotation="[0.05, 0.95, 0.12]"
      :position="[-1.3, -0.2, 0]"
      :wave="0.14"
    />
    <CurvedImage
      src="/_ipx/v_1781268325088&w_1170&f_avif/images/landing/3.nexus/card-2.png"
      :width="4.2"
      :height="4.2"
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
