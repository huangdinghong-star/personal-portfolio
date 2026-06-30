<template>
  <div class="image-trail-lite">
    <img
      v-for="(src, index) in images"
      :key="src"
      :src="src"
      alt=""
      :style="{ '--x': positions[index][0], '--y': positions[index][1], '--r': positions[index][2] }"
    />
  </div>
</template>

<script setup>
const images = [16, 18, 14, 1, 2, 3].map((n) => `/_ipx/v_1781268325088&f_avif&s_1280x1280/images/landing/10.join-us/trail-${n}.png`);
const positions = [
  ["18vw", "8vh", "-8deg"],
  ["31vw", "19vh", "11deg"],
  ["9vw", "31vh", "7deg"],
  ["25vw", "45vh", "-14deg"],
  ["38vw", "37vh", "5deg"],
  ["14vw", "54vh", "18deg"],
];
</script>
