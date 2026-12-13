<template>
  <div class="min-w-0 space-y-4 sm:space-y-5">
    <BaseBorderGlow animated background-color="var(--ui-bg)" :fill-opacity="0">
      <section class="question flex min-h-64 flex-col rounded-2xl bg-muted/50 p-5 sm:min-h-80 sm:p-6">
        <div class="flex items-center justify-between gap-3">
          <p class="text-sm font-medium text-toned" data-testid="it-facts-progress">Question {{ number }} of {{ roundLength }}</p>
          <span class="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary">
            {{ selected === null ? "Your turn" : "Answered" }}
          </span>
        </div>
        <div class="flex flex-1 flex-col items-center justify-center pb-3 pt-10 text-center sm:pb-6">
          <ItFactsMoth :mood="selected === null ? 'thinking' : correct ? 'correct' : 'incorrect'" class="mb-4 w-16 sm:w-20" />
          <h2 ref="statement" tabindex="-1" class="max-w-2xl text-balance text-lg font-semibold leading-snug tracking-tight text-highlighted outline-none max-[360px]:text-base sm:text-2xl">
            <BaseDecryptedText
              :text="fact.statement"
              :speed="40"
              :max-iterations="10"
              use-original-chars-only
              animate-on="view"
              encrypted-class-name="text-muted"
              data-testid="it-facts-statement"
            />
          </h2>
        </div>
      </section>
    </BaseBorderGlow>

    <section class="rounded-2xl border border-default bg-muted/50 p-4 sm:p-6">
      <h2 class="mb-4 text-sm font-medium text-default">Your answer</h2>
      <div class="grid grid-cols-2 gap-3 sm:gap-4" role="group" aria-label="Answer">
        <button
          v-for="option in options"
          :key="option.label"
          type="button"
          class="flex min-h-16 items-center justify-center gap-2 rounded-xl border text-base font-semibold shadow-md focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-default motion-safe:transition motion-safe:enabled:hover:-translate-y-1 sm:min-h-20 sm:text-lg"
          :class="selected === option.value
            ? correct ? 'border-success bg-success/10 text-success' : 'border-error bg-error/10 text-error'
            : 'border-accented bg-default text-highlighted enabled:hover:border-primary enabled:hover:bg-primary/10 disabled:border-default disabled:text-muted'"
          :disabled="selected !== null"
          :aria-pressed="selected === option.value"
          :data-testid="`answer-${option.value}`"
          @click="emit('answer', option.value)"
        >
          <UIcon :name="option.icon" class="size-5 sm:size-6" aria-hidden="true" />{{ option.label }}
        </button>
      </div>

      <div v-if="selected !== null" ref="feedback" class="mt-5 scroll-mb-6 border-t border-default pt-5">
        <div role="status" aria-live="polite" data-testid="it-facts-feedback">
          <div class="flex items-center gap-3">
            <UBadge :color="correct ? 'success' : 'error'" :label="correct ? 'Correct' : 'Incorrect'" variant="subtle" data-testid="it-facts-feedback-badge" />
            <p class="text-sm font-medium text-highlighted">{{ fact.isTrue ? "It's true!" : "It's false!" }}</p>
          </div>
          <p class="mt-3 text-sm leading-6 text-toned" data-testid="it-facts-explanation">{{ fact.explanation }}</p>
        </div>
        <div class="mt-4 flex flex-wrap items-center justify-between gap-4">
          <ULink
            v-if="fact.source"
            :href="fact.source"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 text-xs text-primary hover:underline"
            data-testid="it-facts-source"
          >
            Learn more <UIcon name="i-heroicons-arrow-top-right-on-square" class="size-3.5" aria-hidden="true" />
          </ULink>
          <UButton
            :label="number === roundLength ? 'See result' : 'Next question'"
            trailing-icon="i-heroicons-arrow-right"
            size="lg"
            class="ml-auto"
            data-testid="it-facts-next"
            @click="emit('next')"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { ItFact } from "../../../shared/types/it-facts.type";

const props = defineProps<{ fact: ItFact; number: number; roundLength: number; selected: boolean | null }>();
const emit = defineEmits<{ answer: [choice: boolean]; next: [] }>();
const options = [
  { value: true, label: "True", icon: "i-heroicons-check" },
  { value: false, label: "False", icon: "i-heroicons-x-mark" },
];
const correct = computed(() => props.selected === props.fact.isTrue);
const statement = useTemplateRef<HTMLElement>("statement");
const feedback = useTemplateRef<HTMLElement>("feedback");

onMounted(() => statement.value?.focus({ preventScroll: true }));
watch(feedback, element => element?.scrollIntoView({ block: "nearest" }));
</script>

<style scoped>
.question {
  background-image: radial-gradient(ellipse at 50% 35%, color-mix(in oklab, var(--ui-primary) 7%, transparent), transparent 65%);
}
</style>
