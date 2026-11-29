import type { MorphemeTag } from "../../data/english-words";
import { InteractiveBlock } from "../interactive-block";

import baseIcon from "../../assets/morpheme-tags/base.svg?url";
import boundIcon from "../../assets/morpheme-tags/bound.svg?url";
import freeIcon from "../../assets/morpheme-tags/free.svg?url";
import prefixIcon from "../../assets/morpheme-tags/prefix.svg?url";
import suffixIcon from "../../assets/morpheme-tags/suffix.svg?url";

const TAG_DETAILS: Record<
  Exclude<MorphemeTag, "INFLECTIONAL" | "DERIVATIONAL">,
  { label: string; icon: string }
> = {
  BOUND: { label: "BOUND", icon: boundIcon },
  FREE: { label: "FREE", icon: freeIcon },
  PREFIX: { label: "PREFIX", icon: prefixIcon },
  BASE: { label: "BASE", icon: baseIcon },
  SUFFIX: { label: "SUFFIX", icon: suffixIcon },
};

const MORPHEMES = [
  {
    form: "un",
    tags: ["BOUND", "PREFIX"] as const,
    definition: "not, opposite of",
  },
  {
    form: "break",
    tags: ["FREE", "BASE"] as const,
    definition: "separate into pieces",
  },
  {
    form: "able",
    tags: ["BOUND", "SUFFIX"] as const,
    definition: "capable of being",
  },
];

export function VisualizeUnbreakable() {
  return (
    <InteractiveBlock>
      <p className="mb-4 font-medium text-blue-500">
        The morphemes in <i>unbreakable</i>
      </p>
      <div className="mx-auto grid w-fit grid-cols-3 gap-x-5 text-center">
        {MORPHEMES.map(({ form, tags, definition }) => (
          <div
            key={form}
            className="flex flex-col items-center first:items-end last:items-start"
          >
            <span className="rounded-lg bg-teal-100 px-2 py-1 text-lg font-bold text-teal-500">
              {form}
            </span>
            <div className="my-2 flex flex-wrap justify-center gap-1">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-sm bg-teal-500 px-1.5 py-1 text-xs font-bold leading-none text-teal-100"
                >
                  <img
                    src={TAG_DETAILS[tag].icon}
                    alt=""
                    aria-hidden="true"
                    className="size-4"
                  />
                  {TAG_DETAILS[tag].label}
                </span>
              ))}
            </div>
            <span className="text-sm text-foreground-500">{definition}</span>
          </div>
        ))}
      </div>
    </InteractiveBlock>
  );
}
