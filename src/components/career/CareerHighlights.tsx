"use client";

import { CheckCircle2 } from "lucide-react";

interface CareerHighlightsProps {
  highlights: string[];
}

export default function CareerHighlights({
  highlights,
}: CareerHighlightsProps) {
  return (
    <div className="mt-8">

      <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500">
        Principais Entregas
      </h4>

      <div className="space-y-3">

        {highlights.map((highlight, index) => (
          <div
            key={index}
            className="flex items-start gap-3"
          >
            <CheckCircle2
              size={18}
              className="mt-0.5 shrink-0 text-primary"
            />

            <span className="text-sm leading-6 text-zinc-300">
              {highlight}
            </span>

          </div>
        ))}

      </div>

    </div>
  );
}