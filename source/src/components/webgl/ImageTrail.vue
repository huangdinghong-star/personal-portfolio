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
const images = [
  "/user-content/ppt-media/image1.png",
  "/user-content/ppt-media/image4.gif",
  "/user-content/ppt-media/image8.jpeg",
  "/user-content/ppt-media/image10.jpeg",
  "/user-content/ppt-media/image11.jpeg",
  "/user-content/ppt-media/image13.jpeg",
];
const positions = [
  ["18vw", "8vh", "-8deg"],
  ["31vw", "19vh", "11deg"],
  ["9vw", "31vh", "7deg"],
  ["25vw", "45vh", "-14deg"],
  ["38vw", "37vh", "5deg"],
  ["14vw", "54vh", "18deg"],
];
</script>
