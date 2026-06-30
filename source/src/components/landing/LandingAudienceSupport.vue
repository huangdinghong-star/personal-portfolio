<template>
  <section id="community" class="section audience-section">
    <div class="audience-section__top">
      <h2 class="mega-title audience-section__title">案例墙</h2>
    </div>
    <div class="member-loop" aria-label="Poster cases">
      <div v-for="loop in 2" :key="loop" class="member-loop__track">
        <article v-for="member in members" :key="`${loop}-${member.name}`" class="member-card poster-card">
          <img :src="member.image" :alt="member.name" />
          <span>{{ member.name }}</span>
          <em>{{ member.role }}</em>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
const members = [
  { name: "豪士广告", role: "P1", image: "/user-content/ppt-media/image5.jpeg" },
  { name: "食品插画", role: "P1", image: "/user-content/ppt-media/image6.jpeg" },
  { name: "早餐人物", role: "P1", image: "/user-content/ppt-media/image7.jpeg" },
  { name: "生活新提案", role: "P1", image: "/user-content/ppt-media/image8.jpeg" },
  { name: "运动生活", role: "P1", image: "/user-content/ppt-media/image9.jpeg" },
  { name: "生鲜主题", role: "P1", image: "/user-content/ppt-media/image10.jpeg" },
  { name: "牡丹花", role: "P2", image: "/user-content/ppt-media/image11.jpeg" },
  { name: "酒兰卡角", role: "P2", image: "/user-content/ppt-media/image12.jpeg" },
  { name: "杏仁包装", role: "P3", image: "/user-content/ppt-media/image13.jpeg" },
];
</script>
