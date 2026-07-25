"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface SkillStatProps {
    icon: LucideIcon;
    value: string;
    label: string;
}

export default function SkillStat({
    icon: Icon,
    value,
    label,
}: SkillStatProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{
                y: -6,
                scale: 1.03,
            }}
            viewport={{ once: true }}
            transition={{ duration: .5 }}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 text-center backdrop-blur-xl"
        >
            {/* Glow */}

            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">

                <div className="absolute -top-10 -right-10 h-28 w-28 rounded-full bg-cyan-500/15 blur-3xl" />

            </div>

            <div className="relative z-10">

                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-primary">

                    <Icon size={28} />

                </div>

                <h3 className="text-4xl font-black text-white">
                    {value}
                </h3>

                <p className="mt-2 text-sm uppercase tracking-wider text-zinc-500">
                    {label}
                </p>

            </div>

        </motion.div>
    );
}