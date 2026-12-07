"use client";

import { motion } from "framer-motion";

const education = [
    {
        number: "01",
        institution: "Universidade Paulista (UNIP)",
        degree: "Bacharelado em Sistemas de Informação",
        period: "Ago 2023 — Jun 2027",
        status: "EM ANDAMENTO",
        description:
            "Graduação com foco em sistemas de informação, desenvolvimento de software, lógica de programação e tecnologia.",
    },
    {
        number: "02",
        institution: "SENAI Jandira",
        degree: "Técnico em Desenvolvimento de Sistemas",
        period: "Jul 2019 — Dez 2020",
        status: "CONCLUÍDO",
        description:
            "Formação técnica com foco em desenvolvimento de software, lógica de programação e bancos de dados relacionais.",
    },
    {
        number: "03",
        institution: "SENAI Jandira",
        degree: "Técnico em Redes de Computadores",
        period: "Jul 2017 — Jun 2019",
        status: "CONCLUÍDO",
        description:
            "Formação técnica com foco em redes de computadores, sistemas operacionais, servidores e infraestrutura de TI.",
    },
];

export function Education() {
    return (
        <section id="education" className="overflow-hidden border-t border-white/10 bg-[#141311]">
            <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
                {/* Título da seção */}
                <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
                    <div>
                        <p className="font-mono text-[10px] tracking-[0.22em] text-[#E36B3F] sm:text-xs">
                            05 / FORMAÇÃO
                        </p>

                        <h2 className="mt-7 max-w-2xl text-4xl font-medium tracking-tight text-[#E7E2D8] sm:text-5xl lg:text-6xl">
                            Conhecimento em <span className="font-serif italic text-[#E36B3F]">construção.</span>
                        </h2>
                    </div>

                    <p className="max-w-lg text-sm leading-[1.9] text-[#A39D93] lg:justify-self-end">
                        Minha trajetória acadêmica combina formação técnica em desenvolvimento de software e infraestrutura com ensino superior em sistemas de informação.
                    </p>
                </div>

                {/* Linha do tempo acadêmica */}
                <div className="mt-16 border-t border-white/15">
                    {education.map((item, index) => (
                        <motion.article
                            key={item.number}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.45, delay: index * 0.08 }}
                            className="group grid gap-7 border-b border-white/10 py-9 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-11"
                        >
                            {/* Instituição e formação */}
                            <div>
                                <div className="flex items-center gap-3">
                                    <span className="font-mono text-xs text-[#E36B3F]">
                                        {item.number}
                                    </span>

                                    <span className="h-px w-7 bg-[#E36B3F]/40 transition-all duration-300 group-hover:w-12" />

                                    <span className="font-mono text-[9px] tracking-[0.15em] text-[#77736D]">
                                        FORMAÇÃO ACADÊMICA
                                    </span>
                                </div>

                                <h3 className="mt-5 text-2xl font-medium leading-tight tracking-tight text-[#E7E2D8] transition-colors duration-300 group-hover:text-[#E36B3F] sm:text-3xl">
                                    {item.institution}<span className="text-[#E36B3F]">.</span>
                                </h3>

                                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#A39D93]">
                                    {item.degree}
                                </p>
                            </div>

                            {/* Período e descrição */}
                            <div>
                                <div className="flex flex-wrap items-center justify-between gap-4">
                                    <span className="font-mono text-[10px] tracking-[0.12em] text-[#77736D]">
                                        {item.period}
                                    </span>

                                    <span className={`flex items-center gap-2 font-mono text-[9px] tracking-[0.15em] ${item.status === "EM ANDAMENTO" ? "text-[#E36B3F]" : "text-[#8FBA9A]"}`}>
                                        <span className={`h-1.5 w-1.5 rounded-full ${item.status === "EM ANDAMENTO" ? "bg-[#E36B3F]" : "bg-[#8FBA9A]"}`} />
                                        {item.status}
                                    </span>
                                </div>

                                <p className="mt-6 max-w-xl text-sm leading-[1.9] text-[#A39D93]">
                                    {item.description}
                                </p>
                            </div>
                        </motion.article>
                    ))}
                </div>

                {/* Rodapé da seção */}
                <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#77736D]">
                        Trajetória acadêmica / Formação
                    </span>

                    <span className="font-mono text-[9px] text-[#77736D]">
                        05 — 06
                    </span>
                </div>
            </div>
        </section>
    );
}