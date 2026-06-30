<template>
  <section id="catalog" class="section testimonials-section">
    <div class="testimonials-section__header">
      <h2 class="mega-title">目录</h2>
      <TestimonialsWebgl />
      <div class="testimonials-section__nav small-text">
        <button type="button">P1 广告设计</button>
        <button type="button">P2 字体设计</button>
        <button type="button">P3 版式设计</button>
      </div>
    </div>
    <p class="text-block testimonials-section__copy">从广告、字体到版式，将调研样本整理为可滚动的视觉作品集。</p>
  </section>
</template>

<script setup>
import TestimonialsWebgl from "../webgl/TestimonialsWebgl.vue";
</script>
