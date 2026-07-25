"use client";

import { motion } from "framer-motion";
import { FolderGit2 } from "lucide-react";

export default function ProjectsHeader() {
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
                <FolderGit2 size={16} />
                Projetos
            </div>

            {/* Título */}

            <h2 className="mt-8 text-4xl font-black text-white md:text-5xl">
                Alguns projetos que
                <span className="block text-primary">
                    desenvolvi
                </span>
            </h2>

            {/* Descrição */}

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
                Estes projetos representam minha evolução como desenvolvedor Full Stack,
                envolvendo aplicações web, APIs REST, bancos de dados, arquitetura de
                software e interfaces modernas utilizando tecnologias do ecossistema
                .NET, React, Next.js e Node.js.
            </p>

            {/* Linha */}

            <div className="mx-auto mt-10 h-px w-40 bg-gradient-to-r from-transparent via-primary to-transparent" />

        </motion.div>
    );
}