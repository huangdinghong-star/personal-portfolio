<template>
  <aside v-if="visible" class="cookie-banner" aria-label="Cookie notice">
    <span>This website uses <strong>cookies</strong></span>
    <button type="button" @click="visible = false">Deny</button>
    <button type="button" @click="visible = false">Accept</button>
  </aside>
</template>

<script setup>
import { ref } from "vue";

const visible = ref(true);
</script>
