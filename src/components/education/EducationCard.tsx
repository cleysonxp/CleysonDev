"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Clock3 } from "lucide-react";

type Education = {
  id: number;
  course: string;
  institution: string;
  period: string;
  status: string;
  description: string;
  icon: React.ElementType;
};

interface EducationCardProps {
  education: Education;
}

export default function EducationCard({
  education,
}: EducationCardProps) {
  const Icon = education.icon;

  const isFinished = education.status === "Concluído";

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: .6,
      }}
      whileHover={{
        y: -8,
      }}
      className=" group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl transition-all duration-300"> 

      {/* Glow */}
      <div className=" absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <div className=" absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan-500/15 blur-3xl " />

        <div className=" absolute bottom-0 left-0 h-32 w-32 rounded-full bg-sky-500/10 blur-3xl " />
      </div>

      {/* Conteúdo */}
      <div className="relative z-10">

        {/* Cabeçalho */}
        <div className="flex items-start justify-between">

          <div className=" flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/10 text-primary ">
            <Icon size={30} />
          </div>

          <span className=" rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300 ">
            {education.period}
          </span>

        </div>

        {/* Curso */}
        <h3 className=" mt-8 text-2xl font-bold text-white ">
          {education.course}
        </h3>

        {/* Instituição */}
        <p className="mt-2 text-zinc-400">
          {education.institution}
        </p>

        {/* Linha */}
        <div className=" my-6 h-px w-24 bg-gradient-to-r from-primary to-transparent " />

        {/* Descrição */}
        <p className=" leading-7 text-zinc-400 " >
          {education.description}
        </p>

        {/* Status */}
        <div className=" mt-8 flex items-center gap-3 ">
          {isFinished ? (
            <CheckCircle2
              size={20}
              className="text-green-400"
            />
          ) : (
            <Clock3
              size={20}
              className="text-yellow-400"
            />
          )}

          <span className={`
              font-medium
              ${isFinished
              ? "text-green-400"
              : "text-yellow-400"
            }
            `}
          >
            {education.status}
          </span>

        </div>

      </div>

    </motion.div>
  );
}