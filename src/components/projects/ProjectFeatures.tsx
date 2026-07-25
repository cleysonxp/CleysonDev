"use client";

import { CheckCircle2 } from "lucide-react";

interface ProjectFeaturesProps {
    features: string[];
}

export default function ProjectFeatures({
    features,
}: ProjectFeaturesProps) {
    return (
        <div className="mt-8">

            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500">
                Principais Recursos
            </h4>

            <div className="space-y-3">

                {features.map((feature) => (
                    <div
                        key={feature}
                        className="flex items-start gap-3"
                    >
                        <CheckCircle2
                            size={18}
                            className="mt-0.5 shrink-0 text-primary"
                        />

                        <span className="text-sm leading-6 text-zinc-300">
                            {feature}
                        </span>

                    </div>
                ))}

            </div>

        </div>
    );
}