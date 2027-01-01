"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { FAQS } from "@/data/site";

export default function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-sandstone border-y border-sandstone">
      {FAQS.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="bg-white/60">
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                className="w-full text-left flex items-center justify-between gap-6 py-6 px-5 md:px-8 min-h-[72px] hover:bg-white transition-colors"
              >
                <span className="font-display text-[20px] md:text-[24px] text-forest">{item.q}</span>
                <span className="shrink-0 w-10 h-10 border border-gold/60 flex items-center justify-center text-forest">
                  {isOpen ? <Minus className="w-4 h-4" aria-hidden="true" /> : <Plus className="w-4 h-4" aria-hidden="true" />}
                </span>
              </button>
            </h3>
            {isOpen && (
              <div id={`faq-panel-${i}`} className="px-5 md:px-8 pb-7">
                <p className="text-[17px] leading-[1.85] text-charcoal/85 max-w-3xl">{item.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
