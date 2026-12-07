"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

const contactLinks = [
    {
        label: "LINKEDIN",
        value: "Conecte-se profissionalmente",
        href: "https://linkedin.com/in/cleysondev",
        icon: Linkedin,
    },
    {
        label: "GITHUB",
        value: "Explore meus projetos",
        href: "https://github.com/cleysonxp",
        icon: Github,
    },
];

export function Contact() {
    const currentYear = new Date().getFullYear();

    return (
        <section id="contact" className="relative overflow-hidden border-t border-[var(--border)] px-6 py-24 md:px-12 md:py-32">
            <div className="mx-auto max-w-7xl">
                <div className="mb-20 grid gap-10 md:grid-cols-[1fr_0.7fr] md:items-end">
                    <div>
                        <div className="mb-8 flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-[var(--primary)]">
                            <span>06</span>
                            <span>/</span>
                            <span>CONTATO</span>
                        </div>

                        <h2 className="max-w-3xl text-5xl font-medium leading-[1.08] tracking-[-0.055em] text-[var(--foreground)] md:text-7xl lg:text-8xl">
                            Vamos construir
                            <br />
                            algo <span className="font-serif italic text-[var(--primary)]">juntos.</span>
                        </h2>
                    </div>

                    <p className="max-w-md pb-2 text-base leading-8 text-[var(--muted)] md:text-lg">
                        Estou sempre aberto a conversar sobre novas oportunidades, projetos interessantes e colaborações que gerem valor.
                    </p>
                </div>

                <motion.a
                    href="mailto:cleyson.ribeiro.777@gmail.com"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="group flex flex-col justify-between gap-6 border-y border-[var(--border)] py-8 transition-colors hover:border-[var(--primary)] md:flex-row md:items-center md:py-10"
                >
                    <div>
                        <span className="mb-3 block font-mono text-[10px] tracking-[0.2em] text-[var(--muted)]">
                            PREFERE ENVIAR UM E-MAIL?
                        </span>
                        <span className="break-all text-xl font-medium tracking-tight text-[var(--foreground)] transition-colors group-hover:text-[var(--primary)] md:text-3xl lg:text-4xl">
                            cleyson.ribeiro.777@gmail.com
                        </span>
                    </div>

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-[var(--primary)] text-[var(--primary)] transition-all duration-300 group-hover:bg-[var(--primary)] group-hover:text-[#101010]">
                        <ArrowUpRight size={24} />
                    </div>
                </motion.a>

                <div className="mt-12 grid gap-4 sm:grid-cols-2">
                    {contactLinks.map((link, index) => {
                        const Icon = link.icon;

                        return (
                            <motion.a
                                key={link.label}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className="group flex items-center justify-between border border-[var(--border)] p-6 transition-all duration-300 hover:border-[var(--primary)] md:p-8"
                            >
                                <div className="flex items-center gap-5">
                                    <Icon size={22} className="text-[var(--primary)]" />
                                    <div>
                                        <span className="mb-1 block font-mono text-[10px] tracking-[0.18em] text-[var(--muted)]">
                                            {link.label}
                                        </span>
                                        <span className="text-sm text-[var(--foreground)] md:text-base">
                                            {link.value}
                                        </span>
                                    </div>
                                </div>

                                <ArrowUpRight size={18} className="text-[var(--muted)] transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--primary)]" />
                            </motion.a>
                        );
                    })}
                </div>

                <footer className="mt-28 border-t border-[var(--border)] pt-8">
                    <div className="flex flex-col justify-between gap-6 text-xs text-[var(--muted)] md:flex-row md:items-center">
                        <a href="#home" className="flex items-center gap-1 text-lg font-bold tracking-tight text-[var(--foreground)]">
                            CS<span className="text-[var(--primary)]">.</span>
                        </a>

                        <span className="font-mono tracking-[0.12em]">
                            ENGENHEIRO DE SOFTWARE / DESENVOLVEDOR FULL STACK
                        </span>

                        <div className="flex items-center justify-between gap-6 md:justify-end">
                            <span>© {currentYear} Cleyson Soares</span>
                            <a href="#home" aria-label="Voltar ao topo" className="flex items-center gap-2 transition-colors hover:text-[var(--primary)]">
                                VOLTAR AO TOPO
                                <ArrowDown size={13} className="rotate-180" />
                            </a>
                        </div>
                    </div>
                </footer>
            </div>
        </section>
    );
}