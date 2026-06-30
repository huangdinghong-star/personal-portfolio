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
  ["28vw", "6vh", "-8deg"],
  ["50vw", "8vh", "9deg"],
  ["14vw", "21vh", "7deg"],
  ["33vw", "27vh", "-11deg"],
  ["55vw", "22vh", "5deg"],
  ["20vw", "44vh", "15deg"],
];
</script>
