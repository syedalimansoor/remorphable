import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import { useState } from "react";
import type { EnglishWord } from "../../data/english-words";

type WordPickerProps = {
  words: EnglishWord[];
  query: string;
  onQueryChange: (query: string) => void;
  selectedWord: EnglishWord | null;
  onSelectWord: (word: EnglishWord) => void;
  highlightedPage?: "allomorphy" | "suppletion";
};

export function WordPicker({
  words,
  query,
  onQueryChange,
  selectedWord,
  onSelectWord,
  highlightedPage,
}: WordPickerProps) {
  const [clickedWords, setClickedWords] = useState<Set<string>>(() => new Set());

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <label className="relative mt-7 block shrink-0">
        <span className="sr-only">Search for a word</span>
        <input
          type="search"
          placeholder="Search for a word..."
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          className="w-full rounded bg-background-600 py-2 pl-3 pr-10 text-sm text-white outline-none placeholder:text-foreground-200 focus:ring-2 focus:ring-yellow-500"
        />
        <MagnifyingGlassIcon
          aria-hidden="true"
          size={16}
          className="absolute right-3 top-1/2 -translate-y-1/2"
          weight="duotone"
        />
      </label>

      <div className="mt-4 min-h-0 flex-1 overflow-y-auto overscroll-contain flex flex-wrap content-start gap-2 scrollbar-track-background-700 scrollbar-thumb-foreground-400">
        {words.map((word) => {
          const hasRelevantMorpheme = word.morphemes.some((morpheme) =>
            highlightedPage === "allomorphy"
              ? Boolean(morpheme.allomorphs?.length)
              : highlightedPage === "suppletion"
                ? Boolean(
                    morpheme.lexeme?.members.some(
                      (member) => member.spelling !== morpheme.spelling,
                    ),
                  )
                : false,
          );
          console.log(hasRelevantMorpheme);

          return (
            <button
              type="button"
              key={word.spelling}
              onClick={() => {
                setClickedWords((previous) => {
                  const next = new Set(previous);
                  next.add(word.spelling);
                  return next;
                });
                onSelectWord(word);
              }}
              aria-pressed={selectedWord?.spelling === word.spelling}
              className={cn(
                "relative rounded-md px-2.5 py-1.5 text-sm transition-colors cursor-pointer",
                selectedWord?.spelling === word.spelling
                  ? "bg-yellow-500 text-yellow-900"
                  : "bg-background-600 text-foreground-100 hover:bg-background-800",
              )}
            >
              {hasRelevantMorpheme && !clickedWords.has(word.spelling) && (
                <span
                  aria-hidden="true"
                  className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-yellow-500"
                />
              )}
              {word.spelling}
            </button>
          );
        })}
        {words.length === 0 && (
          <p className="text-sm text-foreground-200">
            No matching words. Try another search.
          </p>
        )}
      </div>
    </div>
  );
}
