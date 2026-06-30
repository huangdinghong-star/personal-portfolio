<template>
  <section id="community" class="section audience-section">
    <div class="audience-section__top">
      <h2 class="mega-title">AUDIENCE<br />SUPPORT</h2>
      <p class="text-block">Already, hundreds have financially supported curators and artists through FOLLOW.ART Cards.</p>
      <p class="text-block">Support Me button in your Card lets people back your work financially.</p>
    </div>
    <div class="member-loop" aria-label="Members">
      <div v-for="loop in 2" :key="loop" class="member-loop__track">
        <article v-for="member in members" :key="`${loop}-${member.name}`" class="member-card">
          <img :src="member.image" :alt="member.name" />
          <span>{{ member.name }}</span>
          <em>{{ member.role }}</em>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
const members = Array.from({ length: 10 }, (_, index) => ({
  name: [
    "Teona Toderel",
    "Erin J Coholan",
    "Baimba Kamara",
    "Alberto Balocca",
    "Thomas Oosterhof",
    "Isabela Galeano",
    "Danny Van der Elst",
    "Sophie Wratzfeld",
    "Maria Isserlis",
    "Venus Nwaokoro",
  ][index],
  role: index % 3 === 0 ? "Curator" : "Artist",
  image: `/_ipx/v_1781268325088&f_avif&s_1280x1280/images/landing/team/person-${index + 1}.jpg`,
}));
</script>
