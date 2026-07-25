"use client";

import { motion } from "framer-motion";

export default function HeroPhoto() {
    return (
        <div className="relative flex items-center justify-center">

            {/* Glow principal */}
            <div className=" absolute h-[450px] w-[450px] rounded-full bg-cyan-500/15 blur-[140px]" />

            {/* Glow secundário */}
            <div className=" absolute h-[320px] w-[320px] rounded-full bg-sky-500/20 blur-[90px]" />

            {/* Anel girando */}
            <motion.div
                animate={{
                    rotate: 360,
                }}
                transition={{
                    duration: 30,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="absolute h-[430px] w-[430px] rounded-full border border-cyan-400/20 border-dashed" />

            {/* Segundo anel */}
            <motion.div
                animate={{
                    rotate: -360,
                }}
                transition={{
                    duration: 45,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className=" absolute h-[380px] w-[380px] rounded-full border " />

            {/* Foto */}
            <motion.div
                animate={{
                    y: [0, -12, 0],
                }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            >
                <motion.img
                    whileHover={{
                        scale: 1.03,
                        rotate: 1,
                    }}
                    transition={{
                        duration: .25,
                    }}
                    src="/perfil.jpeg"
                    alt="Cleyson Soares"
                    className=" relative z-20 h-[340px] w-[340px] rounded-full object-cover border-2 border-cyan-400/70 shadow-[0_0_60px_-10px_rgba(34,211,238,.45)] lg:h-[430px] lg:w-[430px]" />

            </motion.div>

        </div>
    );
}