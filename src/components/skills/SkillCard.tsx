"use client";

import { motion } from "framer-motion";
import SkillBadge from "./SkillBadge";

type Category = {
    id: number;
    title: string;
    icon: React.ElementType;
    description: string;
    technologies: string[];
};

interface SkillCardProps {
    category: Category;
}

export default function SkillCard({
    category,
}: SkillCardProps) {
    const Icon = category.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -8 }}
            viewport={{ once: true }}
            transition={{ duration: .6 }}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl transition-all duration-300"
        >
            {/* Glow */}

            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">

                <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-cyan-500/15 blur-3xl" />

                <div className="absolute bottom-0 left-0 h-32 w-32 rounded-full bg-sky-500/10 blur-3xl" />

            </div>

            <div className="relative z-10">

                {/* Ícone */}

                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-primary">

                    <Icon size={30} />

                </div>

                {/* Título */}

                <h3 className="text-2xl font-bold text-white">
                    {category.title}
                </h3>

                {/* Linha */}

                <div className="my-5 h-px w-24 bg-gradient-to-r from-primary to-transparent" />

                {/* Descrição */}

                <p className="leading-7 text-zinc-400">
                    {category.description}
                </p>

                {/* Tecnologias */}

                <div className="mt-8 flex flex-wrap gap-2">

                    {category.technologies.map((technology) => (
                        <SkillBadge
                            key={technology}
                            technology={technology}
                        />
                    ))}

                </div>

            </div>

        </motion.div>
    );
}