<template>
  <aside v-if="visible" class="cookie-banner" aria-label="Project note">
    <span>内容已替换为 <strong>黄定红2403海报调研</strong></span>
    <button type="button" @click="visible = false">关闭</button>
  </aside>
</template>

<script setup>
import { ref } from "vue";

const visible = ref(true);
</script>
