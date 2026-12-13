<template>
  <ol class="grid grid-cols-10 gap-1 sm:gap-2" aria-label="Question results">
    <li
      v-for="(step, index) in steps"
      :key="index"
      class="flex h-7 items-center justify-center rounded-md border text-xs font-medium tabular-nums sm:h-10 sm:rounded-xl"
      :class="step.color"
      :aria-current="index === currentIndex ? 'step' : undefined"
    >
      <span class="sr-only">Question {{ index + 1 }}: {{ step.label }}</span>
      <UIcon v-if="step.icon" :name="step.icon" class="size-4 sm:size-5" aria-hidden="true" />
      <span v-else aria-hidden="true">{{ index + 1 }}</span>
    </li>
  </ol>
</template>

<script setup lang="ts">
const props = defineProps<{ results: boolean[]; roundLength: number; currentIndex?: number }>();

const steps = computed(() => Array.from({ length: props.roundLength }, (_, index) => {
  const result = props.results[index];
  if (result === true) return { label: "Correct", icon: "i-heroicons-check", color: "border-success/30 bg-success/10 text-success" };
  if (result === false) return { label: "Incorrect", icon: "i-heroicons-x-mark", color: "border-error/30 bg-error/10 text-error" };
  return {
    label: "Unanswered",
    color: index === props.currentIndex ? "border-primary/60 bg-primary/10 text-primary" : "border-default bg-default/60 text-muted",
  };
}));
</script>
