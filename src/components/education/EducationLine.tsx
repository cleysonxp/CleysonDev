"use client";

import { motion } from "framer-motion";

export default function EducationLine() {
  return (
    <motion.div
      initial={{
        scaleY: 0,
      }}
      whileInView={{
        scaleY: 1,
      }}
      viewport={{ once: true }}
      transition={{
        duration: 1.2,
        ease: "easeOut",
      }}
      className=" absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 origin-top lg:block">

      <div className=" h-full w-full bg-gradient-to-b from-transparent via-cyan-400/70 to-transparent"/>
    </motion.div>
  );
}