<template>
  <div aria-hidden="true" class="scene pointer-events-none relative mx-auto w-full max-w-sm px-1 pt-12 text-center sm:px-0" data-testid="it-facts-preview">
    <ItFactsMoth mood="preview" class="mx-auto w-24 sm:w-32" />
    <div class="deck relative mt-2">
      <div class="relative rounded-3xl border border-primary/30 bg-muted p-5 shadow-xl sm:p-7">
        <div class="flex items-center justify-between text-xs font-medium text-primary">
          <span class="flex items-center gap-1.5"><UIcon name="i-heroicons-bolt" class="size-4" />Fact or fiction?</span>
          <span class="tabular-nums">01 / 10</span>
        </div>
        <p class="my-7 text-balance text-lg font-semibold leading-7 tracking-tight text-highlighted sm:text-xl">
          In 1947, engineers found a moth inside the Harvard Mark II.
        </p>
        <div class="grid grid-cols-2 gap-3 text-sm font-medium">
          <span class="flex items-center justify-center gap-2 rounded-xl border border-primary/60 bg-primary/10 py-3 text-primary">
            <UIcon name="i-heroicons-check" class="size-5" />True
          </span>
          <span class="flex items-center justify-center gap-2 rounded-xl border border-accented bg-default py-3 text-toned">
            <UIcon name="i-heroicons-x-mark" class="size-5" />False
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.scene::before {
  position: absolute;
  z-index: -1;
  inset: -10% -30% -25%;
  background: radial-gradient(ellipse at center, rgb(139 92 246 / 17%), transparent 68%);
  content: "";
}
.deck::before,
.deck::after {
  position: absolute;
  z-index: -1;
  inset: 3% 2% -2%;
  border: 1px solid color-mix(in oklab, var(--ui-primary) 28%, var(--ui-border));
  border-radius: 1.5rem;
  background: var(--ui-bg-elevated);
  box-shadow: 0 12px 30px -20px rgb(139 92 246 / 45%);
  transform: rotate(-6deg);
  content: "";
}
.deck::after { transform: rotate(6deg); }
</style>
