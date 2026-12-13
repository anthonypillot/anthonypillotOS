<template>
  <ToolsHero
    :application="itFactsApplication"
    headline="Fact or fiction?"
    accent="You decide."
    description="Ten statements. Two choices. Discover the stories behind the technology you use every day."
    launch-label="Launch IT Facts"
    :features="features"
  >
    <ItFactsLandingScene />
  </ToolsHero>
</template>

<script setup lang="ts">
const features = [
  { title: "Quick rounds", description: "Get ten random questions about software, hardware and the people behind them.", icon: "i-heroicons-bolt" },
  { title: "Learn as you play", description: "See why each answer is true or false. Follow the source if you’re curious.", icon: "i-heroicons-light-bulb" },
  { title: "Beat your best", description: "Try for a perfect ten. Your best score stays on this device, no account needed.", icon: "i-heroicons-trophy" },
];
</script>
