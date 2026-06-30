<template>
  <section class="section centralize-section">
    <div class="centralize-section__intro">
      <h2 class="mega-title centralize-section__title">CENTRA<br />LIZE</h2>
      <p class="text-block">
        No more scattered links, PDFs, and half-finished profiles.
        Have your work together in one clear format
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
  { no: "1", title: "Professional presentation", text: "Portfolio, biography, experience, links and contacts in one place" },
  { no: "2", title: "Financial support", text: "Let people financially support your practice, instantly" },
  { no: "3", title: "Instant sharing", text: "One clear card you can share anywhere your practice is seen" },
  { no: "4", title: "Direct contact", text: "Make it easier for collaborators, curators and artists to reach you" },
];
</script>
