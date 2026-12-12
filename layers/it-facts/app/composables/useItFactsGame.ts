import { itFacts } from "../../shared/data/it-facts.data";
import type { ItFact } from "../../shared/types/it-facts.type";

const roundLength = Math.min(10, itFacts.length);

function drawRound(): ItFact[] {
  const deck = [...itFacts];
  return Array.from({ length: roundLength }, () => {
    const index = Math.floor(Math.random() * deck.length);
    return deck.splice(index, 1)[0]!;
  });
}

export default function useItFactsGame() {
  const { best, save } = useItFactsScore();
  const round = shallowRef<ItFact[]>([]);
  const index = ref(0);
  const answers = ref<boolean[]>([]);
  const currentFact = computed(() => round.value[index.value]);
  const selected = computed(() => answers.value[index.value] ?? null);
  const results = computed(() => answers.value.map((choice, i) => choice === round.value[i]?.isTrue));
  const score = computed(() => results.value.filter(Boolean).length);
  const finished = computed(() => index.value === roundLength);

  function start(): void {
    round.value = drawRound();
    answers.value = [];
    index.value = 0;
  }

  function answer(choice: boolean): void {
    if (currentFact.value && selected.value === null) answers.value.push(choice);
  }

  function next(): void {
    if (selected.value === null) return;
    index.value++;
    if (finished.value) save(score.value);
  }

  return { roundLength, best, currentFact, index, selected, results, score, finished, start, answer, next };
}
