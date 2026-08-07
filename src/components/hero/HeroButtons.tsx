"use client";

import { motion } from "framer-motion";
import {
    Download,
    Github,
    Linkedin,
    Mail,
} from "lucide-react";

const MotionA = motion.a;

export default function HeroButtons() {
    return (
        <div className="flex flex-wrap gap-4">

            {/* Github */}

            <MotionA
                whileHover={{
                    scale: 1.03,
                    y: -2,
                }}
                whileTap={{
                    scale: .98,
                }}
                href="https://github.com/cleysonxp"
                target="_blank"
                className=" inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-white backdrop-blur-xl transition hover:border-cyan-400/40 hover:bg-white/10 ">
                <Github size={18} />
                GitHub
            </MotionA>

            {/* LinkedIn */}

            <MotionA
                whileHover={{
                    scale: 1.03,
                    y: -2,
                }}
                whileTap={{
                    scale: .98,
                }}
                href="https://linkedin.com/in/cleysondev"
                target="_blank"
                className=" inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-white backdrop-blur-xl transition hover:border-cyan-400/40 hover:bg-white/10">
                <Linkedin size={18} />
                LinkedIn
            </MotionA>

            {/* Email */}

            <MotionA
                whileHover={{
                    scale: 1.03,
                    y: -2,
                }}
                whileTap={{
                    scale: .98,
                }}
                href="mailto:cleyson.ribeiro.777@gmail.com"
                className=" inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-white backdrop-blur-xl transition hover:border-cyan-400/40 hover:bg-white/10">
                <Mail size={18} />
                Email
            </MotionA>

            {/* Download CV */}

            <MotionA
                whileHover={{
                    scale: 1.03,
                    y: -2,
                }}
                whileTap={{
                    scale: .98,
                }}
                href="/CV_Cleyson_Soares.pdf"
                download
                className=" group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-500 px-6 py-3 font-semibold text-white shadow-lg shadow-cyan-500/20 transition-all">

                <Download size={18} className=" transition-transform duration-300 group-hover:-translate-y-1 " />

                Download CV
            </MotionA>

        </div>
    );
}