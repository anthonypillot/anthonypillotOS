import type { Application } from "../../../../shared/types/application.type";

export type ItFact = {
  id: string;
  statement: string;
  isTrue: boolean;
  explanation: string;
  source?: string;
};

export const itFactsApplication: Application = {
  id: "it-facts",
  name: "IT Facts",
  description: "Test your tech knowledge with ten true-or-false questions. Discover the story behind each answer and try to beat your best score.",
  path: "/tools/it-facts/application",
  favicon: "/svg/it-facts/logo-light.svg",
  faviconDark: "/svg/it-facts/logo.svg",
};
