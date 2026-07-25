"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export default function EducationHeader() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.7,
      }}
      viewport={{ once: true }}
      className="mx-auto mb-24 max-w-3xl text-center"
    >

      {/* Badge */}
      <div className=" inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300 ">
        <GraduationCap size={16} />

        Formação Acadêmica
      </div>

      {/* Título */}
      <h2 className=" mt-8 text-4xl font-black text-white md:text-5xl ">
        Construindo conhecimento
        <span className="block text-primary">
          desde 2017
        </span>
      </h2>

      {/* Descrição */}
      <p className=" mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
        Cada etapa da minha formação contribuiu para construir uma base
        sólida em tecnologia, desde infraestrutura de redes até
        desenvolvimento Full Stack e arquitetura de software.
      </p>

      {/* Linha */}
      <div className=" mx-auto mt-10 h-px w-40 bg-gradient-to-r from-transparent via-primary to-transparent " />

    </motion.div>
  );
}