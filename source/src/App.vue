<template>
  <main class="app-shell">
    <MotionOrchestrator />
    <PromoHeader />
    <LandingIntro />
    <LandingHowItWorks />
    <LandingTestimonials />
    <LandingCentralize />
    <LandingCardProduct />
    <LandingAudienceSupport />
    <LandingConnectory />
    <LandingJoinUs />
    <FixedJoinButton />
    <CookieBanner />
  </main>
</template>

<script setup>
import PromoHeader from "./components/layout/PromoHeader.vue";
import MotionOrchestrator from "./components/fx/MotionOrchestrator.vue";
import FixedJoinButton from "./components/layout/FixedJoinButton.vue";
import CookieBanner from "./components/layout/CookieBanner.vue";
import LandingIntro from "./components/landing/LandingIntro.vue";
import LandingHowItWorks from "./components/landing/LandingHowItWorks.vue";
import LandingTestimonials from "./components/landing/LandingTestimonials.vue";
import LandingCentralize from "./components/landing/LandingCentralize.vue";
import LandingCardProduct from "./components/landing/LandingCardProduct.vue";
import LandingAudienceSupport from "./components/landing/LandingAudienceSupport.vue";
import LandingConnectory from "./components/landing/LandingConnectory.vue";
import LandingJoinUs from "./components/landing/LandingJoinUs.vue";
</script>
