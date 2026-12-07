"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const skillGroups = [
    {
        number: "01",
        title: "Desenvolvimento Backend",
        description: "Desenvolvimento de APIs, regras de negócio e aplicações do lado do servidor.",
        level: "FOCO PRINCIPAL",
        technologies: ["C#", ".NET", "ASP.NET Core", "ASP.NET Web Forms", "PHP", "Laravel", "Node.js", "APIs REST"],
    },
    {
        number: "02",
        title: "Desenvolvimento Frontend",
        description: "Criação de interfaces web e aplicações Full Stack.",
        level: "EXPERIÊNCIA PROFISSIONAL",
        technologies: ["JavaScript", "TypeScript", "React", "Vue.js", "HTML", "CSS", "Bootstrap", "jQuery"],
    },
    {
        number: "03",
        title: "Bancos de Dados",
        description: "Trabalho com bancos de dados relacionais, consultas e persistência de dados.",
        level: "EXPERIÊNCIA PROFISSIONAL",
        technologies: ["SQL Server", "MySQL", "Entity Framework Core", "SQL", "Stored Procedures"],
    },
    {
        number: "04",
        title: "Ferramentas e Práticas",
        description: "Utilização de ferramentas e práticas para apoiar o desenvolvimento, integrações e colaboração em equipe.",
        level: "FLUXO DE DESENVOLVIMENTO",
        technologies: ["Git", "GitHub", "Docker", "Linux", "JSON", "XML", "Scrum", "Kanban"],
    },
];

const exploring = [
    "Python",
    "Inteligência Artificial",
    "LLMs",
    "Agentes de IA",
];

export function Skills() {
    return (
        <section id="skills" className="overflow-hidden border-t border-white/10 bg-[#101010]">
            <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
                {/* Cabeçalho da seção */}
                <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
                    <div>
                        <p className="font-mono text-[10px] tracking-[0.22em] text-[#E36B3F] sm:text-xs">
                            04 / CONHECIMENTOS
                        </p>

                        <h2 className="mt-7 max-w-2xl text-4xl font-medium tracking-tight text-[#E7E2D8] sm:text-5xl lg:text-6xl">
                            Engenharia através do <span className="font-serif italic text-[#E36B3F]">conhecimento.</span>
                        </h2>
                    </div>

                    <p className="max-w-lg text-sm leading-[1.9] text-[#A39D93] lg:justify-self-end">
                        Tecnologias e práticas desenvolvidas ao longo da minha trajetória profissional, combinando engenharia backend, desenvolvimento Full Stack e gerenciamento de bancos de dados.
                    </p>
                </div>

                {/* Categorias de conhecimento */}
                <div className="mt-16 border-t border-white/15">
                    {skillGroups.map((group, index) => (
                        <motion.article
                            key={group.number}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.45, delay: index * 0.06 }}
                            className="group grid gap-7 border-b border-white/10 py-9 transition-colors duration-300 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-11"
                        >
                            <div className="min-w-0">
                                <div className="flex items-center gap-3">
                                    <span className="font-mono text-xs text-[#E36B3F]">
                                        {group.number}
                                    </span>
                                    <span className="h-px w-7 bg-[#E36B3F]/40 transition-all duration-300 group-hover:w-12" />
                                    <span className="font-mono text-[9px] tracking-[0.15em] text-[#77736D]">
                                        {group.level}
                                    </span>
                                </div>

                                <h3 className="mt-5 text-2xl font-medium tracking-tight text-[#E7E2D8] transition-colors group-hover:text-[#E36B3F] sm:text-3xl">
                                    {group.title}<span className="text-[#E36B3F]">.</span>
                                </h3>

                                <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#77736D]">
                                    {group.description}
                                </p>
                            </div>

                            <div className="flex min-w-0 flex-wrap content-center gap-2.5">
                                {group.technologies.map((technology) => (
                                    <span
                                        key={technology}
                                        className="border border-white/10 px-3 py-2.5 font-mono text-[10px] text-[#C1BBB1] transition-all duration-300 hover:border-[#E36B3F]/50 hover:bg-[#E36B3F]/[0.04] hover:text-[#E7E2D8] sm:px-4 sm:text-xs"
                                    >
                                        {technology}
                                    </span>
                                ))}
                            </div>
                        </motion.article>
                    ))}
                </div>

                {/* Conhecimentos em desenvolvimento */}
                <div className="mt-16 grid gap-8 border border-[#E36B3F]/25 bg-[#191816] p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:p-10">
                    <div>
                        <div className="flex items-center gap-3">
                            <span className="h-2 w-2 rounded-full bg-[#E36B3F]" />
                            <p className="font-mono text-[10px] tracking-[0.2em] text-[#E36B3F]">
                                EM APRENDIZADO
                            </p>
                        </div>

                        <h3 className="mt-5 text-2xl font-medium tracking-tight text-[#E7E2D8] sm:text-3xl">
                            Sempre aprendendo. <span className="font-serif italic text-[#E36B3F]">Sempre evoluindo.</span>
                        </h3>

                        <p className="mt-4 max-w-md text-sm leading-[1.8] text-[#A39D93]">
                            Ampliando meus conhecimentos em Python e inteligência artificial, explorando LLMs e agentes de IA por meio de estudos contínuos e experimentação prática.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3 lg:justify-end">
                        {exploring.map((technology, index) => (
                            <motion.div
                                key={technology}
                                initial={{ opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.35, delay: index * 0.08 }}
                                className="flex items-center gap-3 border border-white/10 bg-[#101010] px-4 py-3"
                            >
                                <span className="font-mono text-[9px] text-[#E36B3F]">
                                    0{index + 1}
                                </span>
                                <span className="font-mono text-xs text-[#C1BBB1]">
                                    {technology}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Detalhes finais */}
                <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#77736D]">
                        Tecnologias / Práticas / Aprendizado contínuo
                    </span>

                    <span className="flex items-center gap-2 font-mono text-[9px] text-[#77736D]">
                        04 — 06
                        <ArrowUpRight size={12} className="text-[#E36B3F]" />
                    </span>
                </div>
            </div>
        </section>
    );
}