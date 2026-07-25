"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function HeroScroll() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{
                opacity: 1,
            }}
            transition={{
                delay: 2,
                duration: 1,
            }}
            className=" absolute bottom-10 left-1/2 z-30 -translate-x-1/2">

            <motion.a
                href="#sobre"
                className=" flex flex-col items-center gap-2 text-zinc-400 transition-colors hover:text-cyan-400"
                whileHover={{
                    scale: 1.05,
                }}
            >

                <span className=" text-xs uppercase tracking-[0.35em]">
                    Scroll
                </span>

                {/* Mouse */}

                <div className="relative flex h-12 w-7 justify-center rounded-full border border-white/15">
                    <motion.div
                        animate={{
                            y: [4, 18, 4],
                        }}
                        transition={{
                            duration: 1.8,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute top-2 h-2 w-2 rounded-full bg-cyan-400" />
                </div>

                <motion.div
                    animate={{
                        y: [0, 8, 0],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                    }}
                >
                    <ChevronDown size={18} />
                </motion.div>
            </motion.a>
        </motion.div>
    );
}