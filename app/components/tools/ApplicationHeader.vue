<template>
  <header class="mb-8 flex justify-between gap-5 border-b border-default pb-6">
    <div class="flex min-w-0 items-center gap-3">
      <NuxtImg class="size-11 shrink-0" :src="application.faviconDark ?? application.favicon" alt="" />
      <div>
        <div class="flex flex-wrap items-center gap-2">
          <h1 class="text-xl font-semibold tracking-tight text-highlighted" :data-testid="`${application.id}-game-heading`">{{ application.name }}</h1>
          <span class="rounded border border-primary/15 bg-primary/10 px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-wider text-primary">{{ category }}</span>
        </div>
        <p class="mt-1 text-xs text-muted">{{ tagline }}</p>
      </div>
    </div>
    <slot />
  </header>
</template>

<script setup lang="ts">
defineProps<{ application: Application; category: string; tagline: string }>();
</script>
