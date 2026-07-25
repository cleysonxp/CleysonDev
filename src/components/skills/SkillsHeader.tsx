"use client";

import { motion } from "framer-motion";
import { Code2 } from "lucide-react";

export default function SkillsHeader() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="mx-auto mb-24 max-w-3xl text-center"
        >
            {/* Badge */}

            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">
                <Code2 size={16} />
                Tecnologias
            </div>

            {/* Título */}

            <h2 className="mt-8 text-4xl font-black text-white md:text-5xl">
                Stack que utilizo
                <span className="block text-primary">
                    para construir soluções
                </span>
            </h2>

            {/* Descrição */}

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
                Tecnologias que utilizo no desenvolvimento de APIs, aplicações web,
                bancos de dados, integrações e arquitetura de software, sempre buscando
                escrever código limpo, escalável e de fácil manutenção.
            </p>

            {/* Linha */}

            <div className="mx-auto mt-10 h-px w-40 bg-gradient-to-r from-transparent via-primary to-transparent" />
        </motion.div>
    );
}