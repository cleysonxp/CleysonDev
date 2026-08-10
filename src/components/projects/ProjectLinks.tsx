"use client";

import { Github, ExternalLink } from "lucide-react";

interface ProjectLinksProps {
    github?: string;
    demo?: string;
}

export default function ProjectLinks({
    github,
    demo,
}: ProjectLinksProps) {
    return (
        <div className="mt-auto flex gap-3 pt-8">

            {github && (
                <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`
                        flex h-11 items-center justify-center gap-2 rounded-xl
                        border border-cyan-500/20 bg-cyan-500/10 px-5
                        text-sm font-medium text-cyan-300
                        transition-all duration-300
                        hover:border-cyan-400
                        hover:bg-cyan-500/20
                        hover:text-white
                        ${demo ? "flex-1" : "w-full"}
                    `}
                >
                    <Github size={18} />
                    Código
                </a>
            )}

            {demo && (
                <a
                    href={demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`
                        flex h-11 items-center justify-center gap-2 rounded-xl
                        bg-white px-5
                        text-sm font-semibold text-black
                        transition-all duration-300
                        hover:scale-[1.02]
                        hover:shadow-[0_0_18px_var(--primary)]
                        ${github ? "flex-1" : "w-full"}
                    `}
                >
                    <ExternalLink size={18} />
                    Demo
                </a>
            )}

        </div>
    );
}