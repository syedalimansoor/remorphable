export const PAGES = {
  morphology: "morphology",
  morphemes: "morphemes",
  inflectionAndDerivation: "inflection-and-derivation",
  allomorphy: "allomorphy",
  suppletionAndLexemes: "suppletion-and-lexemes",
  conclusion: "conclusion",
} as const;

export type Page = (typeof PAGES)[keyof typeof PAGES];

export const PAGE_UNLOCKS: Partial<
  Record<Page, { page: Page; progress: number }>
> = {
  [PAGES.morphemes]: { page: PAGES.morphology, progress: 2 },
  [PAGES.inflectionAndDerivation]: { page: PAGES.morphemes, progress: 2 },
  [PAGES.allomorphy]: { page: PAGES.inflectionAndDerivation, progress: 1 },
  [PAGES.suppletionAndLexemes]: { page: PAGES.allomorphy, progress: 2 },
  [PAGES.conclusion]: { page: PAGES.suppletionAndLexemes, progress: 2 },
};
