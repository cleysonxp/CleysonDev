"use client";

interface CareerTechProps {
    technologies: string[];
}

export default function CareerTech({
    technologies,
}: CareerTechProps) {
    return (
        <div className="mt-8">

            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500">
                Tecnologias
            </h4>

            <div className="flex flex-wrap gap-2">

                {technologies.map((tech) => (
                    <span
                        key={tech}
                        className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400 hover:bg-cyan-500/20 hover:text-white"
                    >
                        {tech}
                    </span>
                ))}

            </div>

        </div>
    );
}