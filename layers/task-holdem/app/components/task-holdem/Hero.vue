<template>
  <ToolsHero
    class="holdem-hero"
    :application="taskHoldemApplication"
    headline="Less guesswork."
    accent="More alignment."
    description="Good estimates aren't a solo act. Bring your team together for planning poker that makes space for every perspective."
    launch-label="Start a planning session"
    :features="features"
  >
    <TaskHoldemLandingScene />
  </ToolsHero>
</template>

<script setup lang="ts">
const features = [
  { title: "A room in seconds", description: "Create a session and share a single invitation link. Your team is one click away.", icon: "i-heroicons-user-group" },
  { title: "Think independently", description: "Keep votes private until the reveal. Give every opinion the space it deserves.", icon: "i-heroicons-lock-closed" },
  { title: "Find your alignment", description: "Reveal together, discuss the differences, and move into the next round with clarity.", icon: "i-heroicons-sparkles" },
];
</script>
