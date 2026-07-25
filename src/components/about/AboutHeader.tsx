"use client";

import { motion } from "framer-motion";

export default function AboutHeader() {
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
      className="mx-auto mb-20 max-w-3xl text-center"
    >
      {/* Badge */}

      <span
        className="
          inline-flex
          rounded-full
          border
          border-cyan-500/20
          bg-cyan-500/10
          px-4
          py-2
          text-sm
          font-medium
          text-cyan-300
        "
      >
        Sobre Mim
      </span>

      {/* Título */}

      <h2
        className="
          mt-8
          text-4xl
          font-black
          text-white
          md:text-5xl
        "
      >
        Mais do que código,
        <span className="block text-primary">
          construo soluções.
        </span>
      </h2>

      {/* Descrição */}

      <p
        className="
          mx-auto
          mt-6
          max-w-2xl
          text-lg
          leading-8
          text-zinc-400
        "
      >
        Conheça um pouco da minha trajetória,
        das tecnologias que utilizo e da forma
        como desenvolvo aplicações modernas,
        escaláveis e focadas em qualidade.
      </p>
    </motion.div>
  );
}