"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AboutCardProps {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  className?: string;
}

export default function AboutCard({
  icon,
  title,
  children,
  className = "",
}: AboutCardProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 25,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: .5,
      }}
      whileHover={{
        y: -6,
        scale: 1.015,
      }}
      className={`
        group
        relative
        h-full
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-white/[0.03]
        backdrop-blur-xl
        p-8
        transition-all
        duration-300
        ${className}
      `}
    >
      {/* Glow */}

      <div
        className="
          absolute
          inset-0
          opacity-0
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
      >
        <div
          className="
            absolute
            -top-20
            -right-20
            h-40
            w-40
            rounded-full
            bg-cyan-500/15
            blur-3xl
          "
        />

        <div
          className="
            absolute
            bottom-0
            left-0
            h-32
            w-32
            rounded-full
            bg-sky-500/10
            blur-3xl
          "
        />
      </div>

      {/* Conteúdo */}

      <div className="relative z-10 flex h-full flex-col">

        {/* Ícone */}

        <div
          className="
            mb-6
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-2xl
            bg-cyan-500/10
            text-primary
          "
        >
          {icon}
        </div>

        {/* Título */}

        <h3
          className="
            text-2xl
            font-bold
            text-white
          "
        >
          {title}
        </h3>

        {/* Linha */}

        <div
          className="
            my-5
            h-px
            w-20
            bg-gradient-to-r
            from-primary
            to-transparent
          "
        />

        {/* Conteúdo */}

        <div
          className="
            flex-1
            text-zinc-400
            leading-7
          "
        >
          {children}
        </div>

      </div>

    </motion.div>
  );
}