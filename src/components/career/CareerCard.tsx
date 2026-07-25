"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import CareerHighlights from "./CareerHighlights";
import CareerTech from "./CareerTech";

type Career = {
    id: number;
    company: string;
    role: string;
    period: string;
    current: boolean;
    summary: string;
    highlights: string[];
    technologies: string[];
};

interface CareerCardProps {
    career: Career;
}

export default function CareerCard({ career }: CareerCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ duration: .6 }}
            viewport={{ once: true }}
            className="group relative w-full max-w-[500px] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl transition-all duration-300"
        >
            {/* Glow */}

            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">

                <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-cyan-500/15 blur-3xl" />

                <div className="absolute bottom-0 left-0 h-32 w-32 rounded-full bg-sky-500/10 blur-3xl" />

            </div>

            <div className="relative z-10">

                {/* Cabeçalho */}

                <div className="flex items-start justify-between">

                    <div>

                        <div className="flex items-center gap-3">

                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-primary">

                                <Briefcase size={28} />

                            </div>

                            <div>

                                <h3 className="text-2xl font-bold text-white">
                                    {career.role}
                                </h3>

                                <p className="text-zinc-400">
                                    {career.company}
                                </p>

                            </div>

                        </div>

                    </div>

                    <span className="flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">

                        <Calendar size={14} />

                        {career.period}

                    </span>

                </div>

                {/* Linha */}

                <div className="my-8 h-px w-24 bg-gradient-to-r from-primary to-transparent" />

                {/* Resumo */}

                <p className="leading-7 text-zinc-400">
                    {career.summary}
                </p>

                {/* Destaques */}

                <CareerHighlights highlights={career.highlights} />

                {/* Tecnologias */}

                <CareerTech technologies={career.technologies} />

                {/* Status */}

                <div className="mt-8 flex items-center gap-3">

                    <CheckCircle2
                        size={18}
                        className="text-primary"
                    />

                    <span className="text-sm font-medium text-primary">
                        Experiência profissional
                    </span>

                </div>

            </div>

        </motion.div>
    );
}