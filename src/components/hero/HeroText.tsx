"use client";

import { motion } from "framer-motion";
import HeroBadge from "./HeroBadge";
import HeroButtons from "./HeroButtons";
import HeroStats from "./HeroStats";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

export default function HeroText() {
  const dataInicio = new Date("2021-01-21");
  const hoje = new Date();

  // let anos = hoje.getFullYear() - dataInicio.getFullYear();
  let anos = 4;

  const aindaNaoCompletou =
    hoje.getMonth() < dataInicio.getMonth() ||
    (hoje.getMonth() === dataInicio.getMonth() &&
      hoje.getDate() < dataInicio.getDate());

  if (aindaNaoCompletou) anos--;

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className="text-center lg:text-left"
    >
      <motion.div variants={item}>
        <HeroBadge />
      </motion.div>

      <motion.h1
        variants={item}
        className="mt-8 text-5xl font-black leading-tight text-white md:text-6xl lg:text-7xl"
      >
        Desenvolvedor

        <span className="block text-primary">
          Full Stack
        </span>

        {/* especializado em .NET */}
      </motion.h1>

      <motion.p
        variants={item}
        className="mt-8 max-w-xl text-lg leading-8 text-zinc-400"
      >
        Sou <strong className="text-white">Cleyson Soares</strong>,
        desenvolvedor Full Stack focado na criação de aplicações web completas,
        unindo back-end robusto e interfaces modernas para entregar soluções
        escaláveis, performáticas e fáceis de manter.
      </motion.p>

      <motion.div
        variants={item}
        className="mt-6 flex flex-wrap gap-3 text-sm"
      >
        <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-cyan-300">
          .NET
        </span>

        <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-cyan-300">
          ASP.NET Core
        </span>

        <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-cyan-300">
          React
        </span>

        <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-cyan-300">
          Next.js
        </span>

        <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-cyan-300">
          TypeScript
        </span>

        <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-cyan-300">
          SQL
        </span>
      </motion.div>

      <motion.div
        variants={item}
        className="mt-12"
      >
        <HeroStats anos={anos} />
      </motion.div>

      <motion.div
        variants={item}
        className="mt-12"
      >
        <HeroButtons />
      </motion.div>
    </motion.div>
  );
}