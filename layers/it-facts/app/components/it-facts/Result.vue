<template>
  <BaseBorderGlow animated background-color="var(--ui-bg)" :fill-opacity="0" data-testid="it-facts-result-region">
    <section class="flex flex-col items-center rounded-2xl bg-muted/50 px-4 py-12 text-center sm:py-16" data-testid="it-facts-result">
      <ItFactsMoth :mood="score === results.length ? 'perfect' : 'complete'" class="mb-6 mt-10 w-24 sm:w-32" />
      <h2 ref="heading" tabindex="-1" class="text-sm font-semibold uppercase tracking-[0.18em] text-primary outline-none" data-testid="it-facts-result-heading">
        Round complete
      </h2>
      <p class="mt-4 text-xl font-medium text-toned" data-testid="it-facts-result-score">
        <span class="sr-only">You scored </span><span class="text-6xl font-semibold tracking-tight text-highlighted">{{ score }}</span> out of {{ results.length }}<span class="sr-only">.</span>
      </p>
      <p class="mt-4 flex items-center gap-2 text-sm text-muted" data-testid="it-facts-result-best">
        <UIcon name="i-heroicons-trophy" class="size-4 text-primary" aria-hidden="true" />Best score: {{ best }}
      </p>
      <ItFactsProgress :results="results" :round-length="results.length" class="mt-8 w-full max-w-md" />
      <UButton label="Play again" trailing-icon="i-heroicons-arrow-path" size="lg" class="mt-8" data-testid="it-facts-play-again" @click="emit('restart')" />
    </section>
  </BaseBorderGlow>
</template>

<script setup lang="ts">
defineProps<{ results: boolean[]; score: number; best: number }>();
const emit = defineEmits<{ restart: [] }>();
const heading = useTemplateRef<HTMLElement>("heading");

onMounted(() => {
  window.scrollTo({ top: 0 });
  heading.value?.focus({ preventScroll: true });
});
</script>
