"use client";

import { motion } from "framer-motion";

const experiences = [
    {
        company: "Ifollow",
        role: "Desenvolvedor Full Stack",
        period: "Set 2026 — Atual",
        current: true,
        description:
            "Atuação no desenvolvimento, manutenção e evolução de aplicações web e APIs REST. Participação na análise de requisitos, investigações técnicas, integrações e melhorias em diferentes partes do sistema.",
        contributions: [
            "Desenvolvimento de aplicações utilizando React, Node.js, JavaScript e TypeScript.",
            "Trabalho com bancos de dados MySQL e SQL Server, operações CRUD e integrações entre APIs.",
            "Exploração de agentes de IA e soluções baseadas em LLMs utilizando Python.",
        ],
        technologies: ["React", "Node.js", "TypeScript", "JavaScript", "MySQL", "Python"],
    },
    {
        company: "Carriers Logística e Transporte",
        role: "Analista de Sistemas",
        period: "Jul 2022 — Jan 2025",
        current: false,
        description:
            "Atuação na manutenção e evolução de sistemas corporativos utilizados por diferentes setores da empresa, contribuindo para aplicações críticas, APIs REST e integrações entre sistemas.",
        contributions: [
            "Desenvolvimento e manutenção de aplicações utilizando C#, .NET e ASP.NET Web Forms.",
            "Desenvolvimento de APIs REST e integrações entre sistemas, trabalhando com JSON e XML.",
            "Criação e otimização de consultas SQL e procedures no SQL Server.",
            "Desenvolvimento de funcionalidades frontend utilizando JavaScript, HTML, CSS, Bootstrap, jQuery e Vue.js.",
        ],
        technologies: ["C#", ".NET", "ASP.NET", "SQL Server", "JavaScript", "Vue.js", "Git"],
    },
    {
        company: "Bitcluster",
        role: "Desenvolvedor Full Stack",
        period: "Jan 2021 — Jun 2022",
        current: false,
        description:
            "Atuação no desenvolvimento, manutenção e evolução de aplicações web, criando novas funcionalidades, serviços backend e integrações para sistemas internos e projetos de clientes.",
        contributions: [
            "Desenvolvimento de aplicações backend e APIs REST utilizando PHP e MySQL.",
            "Construção de interfaces web utilizando HTML, CSS, JavaScript, Bootstrap e Angular.",
            "Participação em integrações, correções de bugs e melhorias contínuas nas aplicações.",
            "Colaboração com a equipe por meio de práticas Scrum e fluxos de trabalho com Git.",
        ],
        technologies: ["PHP", "MySQL", "JavaScript", "Angular", "Bootstrap", "Git", "Scrum"],
    },
];

export function Experience() {
    return (
        <section id="experience" className="overflow-hidden border-t border-white/10 bg-[#101010]">
            <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
                {/* Título da seção */}
                <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
                    <div>
                        <p className="font-mono text-[10px] tracking-[0.22em] text-[#E36B3F] sm:text-xs">
                            02 / EXPERIÊNCIA
                        </p>

                        <h2 className="mt-7 max-w-2xl text-4xl font-medium leading-[1.08] tracking-tight text-[#E7E2D8] sm:text-5xl lg:text-6xl">
                            Uma trajetória construindo <span className="font-serif italic text-[#E36B3F]">soluções.</span>
                        </h2>
                    </div>

                    <p className="max-w-lg text-sm leading-[1.9] text-[#A39D93] lg:justify-self-end">
                        Experiências profissionais marcadas por diferentes desafios de negócio, tecnologias e ambientes colaborativos, que contribuíram para construir uma visão prática sobre o desenvolvimento de software.
                    </p>
                </div>

                {/* Linha do tempo profissional */}
                <div className="mt-16 border-t border-white/15">
                    {experiences.map((experience, index) => (
                        <motion.article
                            key={experience.company}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.45, delay: index * 0.08 }}
                            className="group grid gap-8 border-b border-white/10 py-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-12"
                        >
                            {/* Empresa e cargo */}
                            <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-3">
                                    <span className="font-mono text-xs text-[#E36B3F]">
                                        0{index + 1}
                                    </span>

                                    <span className="h-px w-7 bg-[#E36B3F]/40 transition-all duration-300 group-hover:w-12" />

                                    {experience.current && (
                                        <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.15em] text-[#A39D93]">
                                            <span className="h-1.5 w-1.5 rounded-full bg-[#E36B3F]" />
                                            Atualmente
                                        </span>
                                    )}
                                </div>

                                <h3 className="mt-6 max-w-md text-2xl font-medium leading-tight tracking-tight text-[#E7E2D8] transition-colors duration-300 group-hover:text-[#E36B3F] sm:text-3xl">
                                    {experience.company}<span className="text-[#E36B3F]">.</span>
                                </h3>

                                <p className="mt-3 text-sm text-[#A39D93]">
                                    {experience.role}
                                </p>

                                <p className="mt-5 font-mono text-[10px] tracking-[0.12em] text-[#77736D]">
                                    {experience.period}
                                </p>
                            </div>

                            {/* Detalhes da experiência */}
                            <div className="min-w-0">
                                <p className="text-sm leading-[1.9] text-[#C1BBB1]">
                                    {experience.description}
                                </p>

                                <div className="mt-8">
                                    <p className="mb-5 font-mono text-[9px] uppercase tracking-[0.2em] text-[#77736D]">
                                        Principais contribuições
                                    </p>

                                    <ul className="space-y-4">
                                        {experience.contributions.map((contribution) => (
                                            <li key={contribution} className="flex gap-4 text-sm leading-relaxed text-[#A39D93]">
                                                <span className="mt-[9px] h-1 w-1 shrink-0 bg-[#E36B3F]" />
                                                <span>{contribution}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="mt-9 border-t border-white/[0.08] pt-5">
                                    <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.2em] text-[#77736D]">
                                        Tecnologias
                                    </p>

                                    <div className="flex flex-wrap gap-2">
                                        {experience.technologies.map((technology) => (
                                            <span
                                                key={technology}
                                                className="border border-white/10 px-3 py-2 font-mono text-[10px] text-[#A39D93] transition-colors duration-300 hover:border-[#E36B3F]/40 hover:text-[#E7E2D8]"
                                            >
                                                {technology}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>

                {/* Rodapé da seção */}
                <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#77736D]">
                        Carreira / Experiência profissional
                    </span>

                    <span className="font-mono text-[9px] text-[#77736D]">
                        02 — 06
                    </span>
                </div>
            </div>
        </section>
    );
}