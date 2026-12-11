"use client";

import { useId, useState } from "react";
import { Plus } from "./Icons";

type Item = { title: string; body: string };

/** Numbered accordion. Height animates with the grid-rows 0fr→1fr technique. */
export function Accordion({ items, defaultOpen = 0 }: { items: readonly Item[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const id = useId();

  return (
    <ol className="border-t border-ocean-900/12">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li key={item.title} className="border-b border-ocean-900/12">
            <h3>
              <button
                type="button"
                id={`${id}-h-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-p-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center gap-6 py-7 text-left md:gap-10 md:py-8"
              >
                <span className="display w-10 shrink-0 text-sm text-sky-600 md:w-14">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 text-[1.3rem] font-light leading-snug tracking-[-0.01em] text-ocean-900 transition-colors group-hover:text-sky-600 md:text-[1.75rem]">
                  {item.title}
                </span>
                <span
                  className={`flex size-10 shrink-0 items-center justify-center rounded-full ring-1 ring-ocean-900/15 transition-[rotate,background-color,color] duration-500 ease-out-expo ${
                    isOpen ? "rotate-45 bg-ocean-900 text-white" : "text-ocean-900"
                  }`}
                >
                  <Plus className="size-5" />
                </span>
              </button>
            </h3>
            <div
              id={`${id}-p-${i}`}
              role="region"
              aria-labelledby={`${id}-h-${i}`}
              className={`grid transition-[grid-template-rows] duration-700 ease-out-expo ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-8 pl-16 text-[1.02rem] leading-relaxed text-ocean-900/70 md:pl-24">
                  {item.body}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
