"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness } from "lucide-react";

export default function HeroBadge() {
    return (
        <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex"
        >
            <div className=" group relative flex items-center gap-3 overflow-hidden rounded-full border border-cyan-400/20 bg-cyan-500/5 px-5 py-2.5 backdrop-blur-xl">

                {/* Glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-cyan-400/10 to-cyan-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Bolinha */}
                <span className="relative flex h-3 w-3">

                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />

                    <span
                        className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400" />
                </span>

                <BriefcaseBusiness
                    size={16}
                    className="relative text-cyan-300"
                />

                <span className="relative text-sm font-medium tracking-wide text-zinc-200">
                    Disponível para oportunidades
                </span>
            </div>
        </motion.div>
    );
}