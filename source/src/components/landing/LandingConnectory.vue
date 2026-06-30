<template>
  <section id="connectory" class="section connectory-section">
    <div class="connectory-section__header">
      <p class="text-block">字体与版式设计参考</p>
      <h2 class="mega-title">版式</h2>
      <ConnectoryWebgl class="connectory-section__webgl" />
    </div>
    <div class="connectory-section__copy">
      <p class="text-block">从单张海报进入系列排版</p>
      <p class="text-block">
        通过植物信息图、卡牌视觉、人物拼贴等样本，观察图像比例、文字分组、留白和色块如何建立阅读顺序。
      </p>
    </div>
  </section>
</template>

<script setup>
import ConnectoryWebgl from "../webgl/ConnectoryWebgl.vue";
</script>
