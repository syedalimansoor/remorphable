import { persistentMap } from "@nanostores/persistent";
import { useStore } from "@nanostores/react";
import { SpeakerHighIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import { useEffect, useState } from "react";
import busesAudio from "../../assets/audio/pronunciation_en_buses.mp3?url";
import catsAudio from "../../assets/audio/pronunciation_en_cats.mp3?url";
import dogsAudio from "../../assets/audio/pronunciation_en_dogs.mp3?url";
import { PAGES } from "../../constants";
import { $progress } from "../../stores/progress";
import { clearPersistentMap } from "../../stores/reset-persistent";
import { InteractiveBlock } from "../interactive-block";

const answers = { cats: "/s/", dogs: "/z/", buses: "/ɪz/" };
const pronunciations: Record<string, string> = {
  cats: catsAudio,
  dogs: dogsAudio,
  buses: busesAudio,
};
const descriptions = {
  "/s/": "as in “snake”",
  "/z/": "as in “zoo”",
  "/ɪz/": "as in “is”",
};
const $pluralAnswers = persistentMap<Record<string, string>>(
  "interactive-plural-sounds",
  {
    cats: "",
    dogs: "",
    buses: "",
  },
  { encode: JSON.stringify, decode: (value) => JSON.parse(value) },
);
export const resetPluralSounds = () => {
  clearPersistentMap("interactive-plural-sounds");
  $pluralAnswers.set({});
};

export function PluralSounds() {
  const values = useStore($pluralAnswers);
  const [isHydrated, setIsHydrated] = useState(false);
  const isCompleted = Object.keys(answers).every((word) =>
    Boolean(values[word]),
  );
  const isCorrect =
    isCompleted &&
    Object.entries(answers).every(([word, answer]) => values[word] === answer);
  useEffect(() => {
    setIsHydrated(true);
  }, []);
  useEffect(() => {
    if (isHydrated && isCorrect) $progress.setKey(PAGES.allomorphy, 2);
  }, [isCorrect, isHydrated]);
  return (
    <InteractiveBlock
      isCompleted={isCompleted}
      isCorrect={isCorrect}
      feedbackMessage="Say the words aloud—the plural ending depends on the final sound of each base word."
    >
      <p className="mb-4 max-w-xl font-medium leading-snug text-blue-500">
        Select the exact sound that the plural “-s” or “-es” makes at the end of
        these words.
      </p>
      <div className="space-y-4">
        {Object.entries(answers).map(([word]) => (
          <fieldset key={word}>
            <legend className="mb-2 flex items-center gap-2 font-bold text-teal-500">
              <span>{word}</span>
              <button
                type="button"
                aria-label={`Play pronunciation of ${word}`}
                title={`Play ${word}`}
                className="inline-flex text-foreground-200 hover:text-teal-500 transition-colors cursor-pointer relative before:absolute before:-inset-1"
                onClick={() => void new Audio(pronunciations[word]).play()}
              >
                <SpeakerHighIcon size={12} weight="fill" />
              </button>
            </legend>
            <div className="space-y-2">
              {Object.entries(descriptions).map(([sound, description]) => {
                const isSelected = isHydrated && values[word] === sound;

                return (
                  <label
                    key={sound}
                    className="flex items-center gap-2 text-sm"
                  >
                    <span
                      className={cn(
                        "rounded-md px-2 py-1 select-none cursor-pointer",
                        isSelected
                          ? "bg-teal-100 font-bold text-teal-500"
                          : "bg-background-100",
                      )}
                    >
                      <input
                        className="sr-only"
                        type="radio"
                        name={word}
                        checked={isSelected}
                        onChange={() => $pluralAnswers.setKey(word, sound)}
                      />
                      {sound}
                    </span>
                    <span>({description})</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
    </InteractiveBlock>
  );
}
