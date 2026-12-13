<template>
  <section class="relative isolate mx-auto w-full max-w-7xl overflow-x-clip px-4 pb-12 pt-24 sm:px-6 sm:pt-28 lg:px-8">
    <ToolsApplicationHeader
      :application="itFactsApplication"
      category="Solo quiz"
      tagline="Fact or fiction? You decide."
      class="flex-wrap items-center max-sm:mb-5 max-[360px]:gap-1"
    >
      <p class="flex items-center gap-2 text-xs text-muted max-[360px]:gap-1">
        <UIcon name="i-heroicons-trophy" class="size-5 text-primary" aria-hidden="true" />
        <span class="max-sm:sr-only">Best score</span>
        <span class="font-medium tabular-nums text-highlighted">{{ best }} / {{ roundLength }}</span>
      </p>
    </ToolsApplicationHeader>

    <ItFactsResult v-if="finished" :results="results" :score="score" :best="best" @restart="start" />
    <div v-else-if="currentFact" ref="workspace" class="grid scroll-mt-20 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-6">
      <ItFactsQuestion
        :key="currentFact.id"
        :fact="currentFact"
        :number="index + 1"
        :round-length="roundLength"
        :selected="selected"
        @answer="answer"
        @next="next"
      />
      <aside class="order-first rounded-2xl border border-default bg-muted/50 p-4 sm:p-5 lg:order-last" aria-label="Your round">
        <div class="flex items-center justify-between gap-3">
          <h2 class="text-sm font-medium text-default">Your round</h2>
          <p class="text-xs tabular-nums text-primary" data-testid="it-facts-running-score">Score: {{ score }} / {{ roundLength }}</p>
        </div>
        <ItFactsProgress :results="results" :round-length="roundLength" :current-index="index" class="mt-3 lg:mt-5 lg:grid-cols-5" />
        <div class="mt-5 hidden justify-between border-t border-default pt-4 text-xs text-muted lg:flex">
          <span class="flex items-center gap-1"><UIcon name="i-heroicons-check-circle" class="size-4 text-success" />{{ score }} correct</span>
          <span class="flex items-center gap-1"><UIcon name="i-heroicons-x-circle" class="size-4 text-error" />{{ results.length - score }} incorrect</span>
        </div>
      </aside>
    </div>
    <ItFactsWelcome v-else :round-length="roundLength" @start="start" />
  </section>
</template>

<script setup lang="ts">
useApplicationSeo(itFactsApplication);

const { roundLength, best, currentFact, index, selected, results, score, finished, start, answer, next } = useItFactsGame();
const workspace = useTemplateRef<HTMLElement>("workspace");

watch(currentFact, () => {
  const panel = workspace.value;
  if (!panel) return;
  // Keep the tool header in view when the question and both answers fit below it.
  if (panel.getBoundingClientRect().bottom + window.scrollY <= window.innerHeight) window.scrollTo({ top: 0 });
  else panel.scrollIntoView({ block: "start" });
}, { flush: "post" });
</script>
