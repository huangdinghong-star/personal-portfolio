<template>
  <section class="section how-section">
    <div class="how-section__media">
      <GetSeenWebgl />
      <button class="how-section__play" type="button" aria-label="Play video">▶</button>
      <span class="how-section__media-title">How FOLLOW.<br />ART works?</span>
    </div>
    <div class="how-section__copy">
      <h2 class="mega-title how-section__title">CURATORS<br />AND ARTISTS</h2>
      <p class="text-block how-section__description">
        - Share your practice.<br />
        - Build new relationships.<br />
        - Get financial support.<br /><br />
        All in one place people can access instantly
      </p>
    </div>
  </section>
</template>

<script setup>
import GetSeenWebgl from "../webgl/GetSeenWebgl.vue";
</script>
