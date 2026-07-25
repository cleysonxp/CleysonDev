"use client";

import { motion, animate } from "framer-motion";
import { useEffect, useState } from "react";

type StatProps = {
    value: number;
    suffix?: string;
    label: string;
};

function Stat({ value, suffix = "", label }: StatProps) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const controls = animate(0, value, {
            duration: 2,
            onUpdate(latest) {
                setCount(Math.floor(latest));
            },
        });

        return () => controls.stop();
    }, [value]);

    return (
        <motion.div
            whileHover={{
                y: -5,
                scale: 1.03,
            }}
            transition={{
                duration: .2,
            }}
            className=" group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] px-8 py-6 backdrop-blur-xl">

            {/* Glow */}
            <div className=" absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

            <h2 className=" relative text-4xl font-black text-primary">
                {count}
                {suffix}
            </h2>

            <p className="relativemt-2text-smtracking-widetext-zinc-400">
                {label}
            </p>
        </motion.div>
    );
}

type HeroStatsProps = {
    anos: number;
};

export default function HeroStats({
    anos,
}: HeroStatsProps) {
    return (
        <div
            className="grid grid-cols-2 gap-5 md:grid-cols-3">
            <Stat
                value={anos}
                suffix="+"
                label="Anos de experiência"
            />

            <Stat
                value={18}
                suffix="+"
                label="Projetos desenvolvidos"
            />

            <Stat
                value={12}
                suffix="+"
                label="Tecnologias"
            />
        </div>
    );
}