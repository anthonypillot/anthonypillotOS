<template>
  <div ref="root" class="moth relative shrink-0" :data-mood="mood" :data-visible="visible" aria-hidden="true">
    <span class="speech absolute bottom-[86%] left-[82%] w-max max-w-[31vw] rounded-2xl border border-accented bg-elevated px-3 py-2 text-center text-xs font-medium text-toned">
      {{ messages[mood] }}
    </span>
    <svg viewBox="0 0 40 30" shape-rendering="crispEdges" class="block w-full overflow-visible">
      <g v-for="side in ['left', 'right']" :key="side" :transform="side === 'right' ? 'translate(40 0) scale(-1 1)' : undefined">
        <g class="wing">
          <path fill="#433482" d="M1 6h6v1h3v1h3v2h2v2h3v11h-2v2h-2v2H8v-1H6v-2H5v-4H3v-2H2v-3H1v-3H0V7h1z" />
          <path fill="#9774ea" d="M6 17h10v6h-2v2h-2v1H8v-1H7v-2H6z" />
          <path fill="#cebaff" d="M7 20h3v1h3v2h-2v1H8v-1H7z" />
          <path fill="#bba5ff" d="M1 7h6v1h3v1h3v2h2v3h1v5H5v-1H3v-3H2v-3H1z" />
          <path fill="#ede9fe" d="M1 7h6v1h3v1h3v2h-2v-1H8V9H4v2H2v1H1z" />
          <path fill="#8056d7" d="M3 14h2v2h2v1h4v-1h2v2h3v2H7v-1H5v-1H3zM6 11h4v1h1v3H7v-1H6z" />
          <path fill="#ffe5a0" d="M7 11h2v1h1v1H9v1H7v-1H6v-1h1z" />
        </g>
        <path fill="#efa969" d="M11 1h3v1h2v2h2v4h-2V5h-1V3h-4z" />
        <path fill="#ffe3a2" d="M10 1h1V0h3v2h-2v1h-2zM15 3h1v1h-1z" />
      </g>
      <path fill="#493465" d="M16 17h8v8h-1v2h-2v1h-2v-1h-2v-2h-1z" />
      <path fill="#ffcb83" d="M17 20h6v3h-6zM18 24h4v2h-4z" />
      <path fill="#e1abd2" d="M15 9V7h3V6h4v1h3v2h2v2h1v5h-1v2h-2v2h-2v1h-6v-1h-2v-2h-2v-2h-1v-5h1V9z" />
      <path fill="#fff2d6" d="M13 11h1V9h2V8h2V7h4v1h2v1h2v2h1v5h-2v2h-2v1h-6v-1h-2v-2h-2z" />
      <path fill="#ff92a7" d="M13 15h3v1h-3zM24 15h3v1h-3z" />
      <g fill="#332443">
        <path v-if="happy" d="M15 13h1v-1h1v1h1v1h-1v-1h-1v1h-1zM22 13h1v-1h1v1h1v1h-1v-1h-1v1h-1z" />
        <g v-else class="eyes">
          <path d="M15 11h3v4h-3zM22 11h3v4h-3z" />
          <path fill="#fff" d="M15 11h1v1h-1zM22 11h1v1h-1z" />
        </g>
        <path v-if="mood === 'incorrect'" d="M19 15h2v2h-2z" />
        <path v-else d="M18 15h1v1h2v-1h1v1h-1v1h-2v-1h-1z" />
      </g>
    </svg>
  </div>
</template>

<script setup lang="ts">
const messages = {
  preview: "I can explain.",
  ready: "Ready?",
  thinking: "Hmm…",
  correct: "Nailed it!",
  incorrect: "Now we know!",
  complete: "You did it!",
  perfect: "Absolutely bug-free!",
};

const props = defineProps<{ mood: keyof typeof messages }>();
const happy = computed(() => ["correct", "complete", "perfect"].includes(props.mood));
const root = useTemplateRef<HTMLElement>("root");
const visible = ref(false);
let observer: IntersectionObserver | undefined;

onMounted(() => {
  if (!root.value) return;
  observer = new IntersectionObserver(([entry]) => { visible.value = entry?.isIntersecting ?? false; });
  observer.observe(root.value);
});

onBeforeUnmount(() => observer?.disconnect());
</script>

<style scoped>
.speech {
  transform: rotate(4deg);
  box-shadow: 0 8px 24px -16px color-mix(in oklab, var(--ui-primary) 35%, transparent);
}
.speech::after {
  position: absolute;
  bottom: -5px;
  left: 1rem;
  width: 9px;
  height: 9px;
  border-right: 1px solid var(--ui-border-accented);
  border-bottom: 1px solid var(--ui-border-accented);
  background: var(--ui-bg-elevated);
  transform: rotate(45deg);
  content: "";
}
.wing { transform-origin: 17px 15px; }
.eyes { transform-origin: 20px 14px; }
@media (prefers-reduced-motion: no-preference) {
  .moth[data-visible="true"] {
    .speech { animation: float 4s ease-in-out infinite; }
    svg { animation: float 3s ease-in-out infinite; }
    .eyes { animation: blink 4s steps(2) infinite; }
    .wing { animation: flutter 1.2s steps(3) infinite; }
    &[data-mood="correct"] svg, &[data-mood="complete"] svg { animation: jump 550ms ease-out; }
    &[data-mood="incorrect"] svg { animation: wobble 500ms ease-out; }
    &[data-mood="perfect"] svg { animation: flight 2s ease-in-out infinite; }
  }
}
@keyframes float { 50% { translate: 0 -4px; } }
@keyframes blink { 0%, 92%, 100% { transform: scaleY(1); } 96% { transform: scaleY(0.25); } }
@keyframes flutter { 50% { transform: scaleX(0.88) rotate(5deg); } }
@keyframes jump { 40% { transform: translateY(-18%) rotate(9deg); } 75% { transform: rotate(-6deg); } }
@keyframes wobble { 25%, 75% { transform: rotate(-10deg); } 50% { transform: rotate(10deg); } }
@keyframes flight { 25% { transform: translate(-15%, -20%) rotate(-12deg); } 75% { transform: translate(15%, -14%) rotate(12deg); } }
</style>
