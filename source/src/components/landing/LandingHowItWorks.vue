<template>
  <section id="info" class="section how-section">
    <div class="how-section__media">
      <GetSeenWebgl />
      <button class="how-section__play" type="button" aria-label="Poster research">P</button>
      <span class="how-section__media-title">Basic<br />Info</span>
    </div>
    <div class="how-section__copy">
      <h2 class="mega-title how-section__title">基本<br />信息</h2>
      <p class="text-block how-section__description">
        <span>姓名：黄定红</span>
        <span>教育经历：视觉传达设计本科</span>
        <span>掌握软件：Ps、Ai 等软件</span>
        <span>研究主题：阅读策略单与海报视觉表达</span>
      </p>
    </div>
  </section>
</template>

<script setup>
import GetSeenWebgl from "../webgl/GetSeenWebgl.vue";
</script>
