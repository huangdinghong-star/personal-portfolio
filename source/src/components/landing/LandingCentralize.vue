<template>
  <section class="section centralize-section">
    <div class="centralize-section__intro">
      <h2 class="mega-title centralize-section__title">研究<br />结构</h2>
      <p class="text-block">
        将 PPT 中的全部内容拆分为四个板块：个人信息、广告设计样本、字体设计观察、版式设计参考。
      </p>
    </div>
    <div class="centralize-section__cards">
      <article v-for="card in cards" :key="card.title" class="flip-card">
        <div class="flip-card__inner">
          <div class="flip-card__face">
            <span>{{ card.no }}</span>
            <strong>{{ card.title }}</strong>
          </div>
          <div class="flip-card__face flip-card__face--back">
            <span>{{ card.no }}</span>
            <p>{{ card.text }}</p>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
const cards = [
  { no: "01", title: "基本信息", text: "黄定红，视觉传达设计本科，掌握 Ps、Ai 等设计软件。" },
  { no: "02", title: "广告设计", text: "围绕食品、生活方式、插画海报样本展开广告视觉调研。" },
  { no: "03", title: "字体设计", text: "观察标题字、手写字、信息层级与商业海报中的文字表达。" },
  { no: "04", title: "版式设计", text: "整理植物、卡牌、人物图文排版等多种版面组织方法。" },
];
</script>
