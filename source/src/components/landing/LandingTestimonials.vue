<template>
  <section class="section testimonials-section">
    <div class="testimonials-section__header">
      <h2 class="mega-title">TESTIMONIALS</h2>
      <TestimonialsWebgl />
      <div class="testimonials-section__nav small-text">
        <button type="button">Prev</button>
        <button type="button">Next</button>
      </div>
    </div>
    <p class="text-block testimonials-section__copy">Our Members Say</p>
  </section>
</template>

<script setup>
import TestimonialsWebgl from "../webgl/TestimonialsWebgl.vue";
</script>
