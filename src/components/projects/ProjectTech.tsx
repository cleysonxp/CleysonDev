"use client";

import { motion } from "framer-motion";

interface ProjectTechProps {
    technologies: string[];
}

export default function ProjectTech({
    technologies,
}: ProjectTechProps) {
    return (
        <div className="mt-8">

            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500">
                Tecnologias
            </h4>

            <div className="flex flex-wrap gap-2">

                {technologies.map((technology) => (
                    <motion.span
                        key={technology}
                        whileHover={{
                            y: -2,
                            scale: 1.05,
                        }}
                        transition={{
                            duration: 0.2,
                        }}
                        className="cursor-default rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1.5 text-sm font-medium text-cyan-300 transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-500/20 hover:text-white hover:shadow-[0_0_15px_rgba(56,189,248,0.25)]"
                    >
                        {technology}
                    </motion.span>
                ))}

            </div>

        </div>
    );
}