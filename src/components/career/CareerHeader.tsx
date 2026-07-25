"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

export default function CareerHeader() {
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
        <Briefcase size={16} />
        Experiência Profissional
      </div>

      {/* Título */}

      <h2 className="mt-8 text-4xl font-black text-white md:text-5xl">
        Transformando
        <span className="block text-primary">
          desafios em software
        </span>
      </h2>

      {/* Descrição */}

      <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
        Ao longo da minha carreira participei do desenvolvimento de sistemas internos,
        APIs REST, integrações entre plataformas e automações corporativas,
        sempre buscando entregar soluções escaláveis, organizadas e com foco no negócio.
      </p>

      {/* Linha */}

      <div className="mx-auto mt-10 h-px w-40 bg-gradient-to-r from-transparent via-primary to-transparent" />
    </motion.div>
  );
}