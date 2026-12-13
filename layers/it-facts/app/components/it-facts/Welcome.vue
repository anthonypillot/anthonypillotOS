<template>
  <div class="grid overflow-hidden rounded-3xl border border-default bg-muted/40 lg:grid-cols-2">
    <div class="intro hidden flex-col justify-between border-r border-default p-10 lg:flex">
      <div>
        <p class="text-4xl font-semibold leading-tight tracking-tight text-highlighted">
          How well do you<br><span class="text-primary">know your tech?</span>
        </p>
        <p class="mt-5 max-w-sm text-sm leading-7 text-muted">
          From the origins of programming languages to the bugs that made history, put your instincts to the test.
        </p>
      </div>
      <div class="my-12 flex items-center justify-center gap-4" aria-hidden="true">
        <div class="intro-card -rotate-12 border-default bg-default"><UIcon name="i-heroicons-check" class="size-8" /></div>
        <div class="intro-card -translate-y-5 border-primary/40 bg-primary/10 text-4xl font-semibold text-primary">?</div>
        <div class="intro-card rotate-12 border-default bg-default"><UIcon name="i-heroicons-x-mark" class="size-8" /></div>
      </div>
      <div class="flex flex-wrap gap-4 text-xs text-muted">
        <span class="flex items-center gap-2"><UIcon name="i-heroicons-user-circle" class="size-4" />No account needed</span>
        <span class="flex items-center gap-2"><UIcon name="i-heroicons-clock" class="size-4" />No time limit</span>
        <span class="flex items-center gap-2"><UIcon name="i-heroicons-bolt" class="size-4" />Instant feedback</span>
      </div>
    </div>

    <div class="flex flex-col items-center justify-center px-6 py-12 text-center sm:min-h-[32rem] sm:p-10 lg:p-12">
      <ItFactsMoth mood="ready" class="mb-6 mt-6 w-24 sm:w-28" />
      <h2 class="text-balance text-2xl font-semibold tracking-tight text-highlighted" data-testid="it-facts-progress">
        A round of {{ roundLength }} questions awaits
      </h2>
      <p class="mt-3 max-w-sm text-sm leading-6 text-muted">
        Choose True or False for each statement. You’ll get an explanation after every answer.
      </p>
      <UButton
        label="Start a round"
        trailing-icon="i-heroicons-arrow-right"
        size="lg"
        class="mt-8 w-full max-w-sm justify-center"
        data-testid="start-round-button"
        @click="emit('start')"
      />
      <p class="mt-3 text-xs leading-5 text-muted">Your best score is saved on this device.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ roundLength: number }>();
const emit = defineEmits<{ start: [] }>();
</script>

<style scoped>
.intro {
  background: radial-gradient(ellipse at 50% 60%, color-mix(in oklab, var(--ui-primary) 9%, transparent), transparent 70%);
}
.intro-card {
  display: grid;
  width: 5rem;
  height: 7rem;
  place-items: center;
  border-width: 1px;
  border-radius: 1rem;
}
</style>
