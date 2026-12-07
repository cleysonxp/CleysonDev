"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const technologies = ["C#", ".NET", "ASP.NET Core", "React", "Node.js", "SQL Server"];

export function Hero() {
    return (
        <section className="relative isolate overflow-hidden bg-[#101010] pt-28">
            <div className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute right-0 top-0 h-[700px] w-[700px] rounded-full bg-[#E36B3F]/[0.06] blur-[150px]" />
                <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: "linear-gradient(rgba(231,226,216,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(231,226,216,0.25) 1px, transparent 1px)", backgroundSize: "80px 80px" }} />
            </div>

            <div className="mx-auto max-w-[1440px] px-6 pb-20 pt-16 lg:px-12 lg:pb-28 lg:pt-24">
                <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }}>
                        <p className="flex items-center gap-3 font-mono text-[11px] tracking-[0.25em] text-[#E36B3F]">
                            <span className="h-px w-8 bg-[#E36B3F]" />
                            SOFTWARE ENGINEER / PORTFOLIO
                        </p>

                        <h1 className="mt-10 max-w-4xl text-6xl font-semibold leading-[0.98] tracking-[-0.06em] text-[#E7E2D8] sm:text-7xl lg:text-[100px]">
                            I build
                            <br />
                            software with
                            <br />
                            <span className="font-serif italic font-normal text-[#E36B3F]">purpose.</span>
                        </h1>

                        <p className="mt-10 max-w-xl text-base leading-8 text-[#A39D93] sm:text-lg">
                            I'm Cleyson Soares, a Software Engineer focused on backend
                            development, C#/.NET and full stack applications. I enjoy
                            building reliable solutions that solve real-world problems.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-x-5 gap-y-3">
                            {technologies.map((technology) => (
                                <span key={technology} className="font-mono text-[11px] text-[#A39D93]">
                                    {technology}
                                </span>
                            ))}
                        </div>

                        <div className="mt-12 flex flex-wrap items-center gap-8">
                            <a href="#projects" className="group flex items-center gap-4 text-sm text-[#E7E2D8]">
                                Explore my work
                                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E36B3F] text-[#101010] transition-transform duration-300 group-hover:translate-x-1">
                                    ↗
                                </span>
                            </a>

                            <a href="#contact" className="text-sm text-[#A39D93] transition-colors hover:text-[#E36B3F]">
                                Get in touch
                            </a>
                        </div>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }} className="relative mx-auto w-full max-w-[490px]">
                        <div className="absolute -right-5 -top-5 z-10 font-mono text-[10px] tracking-widest text-[#E36B3F]">
                            FIG. 001 — PROFILE
                        </div>

                        <div className="relative aspect-[4/5] overflow-hidden bg-[#25221F]">
                            <Image
                                src="/images/cleyson-profile.jpg"
                                alt="Cleyson Soares, Software Engineer"
                                fill
                                priority
                                sizes="(max-width: 1024px) 90vw, 40vw"
                                className="object-cover object-center"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-[#101010]/70 via-transparent to-transparent" />

                            <div className="absolute bottom-6 left-6">
                                <p className="font-mono text-[10px] tracking-[0.2em] text-[#E7E2D8]/70">
                                    SOFTWARE ENGINEER
                                </p>
                                <p className="mt-2 text-2xl font-semibold tracking-tight text-[#E7E2D8]">
                                    Cleyson Soares<span className="text-[#E36B3F]">.</span>
                                </p>
                            </div>
                        </div>

                        <div className="absolute -bottom-5 -left-5 -z-10 h-full w-full border border-[#E36B3F]/40" />
                        <div className="absolute -bottom-12 right-0 font-mono text-[10px] tracking-widest text-[#77736D]">
                            BRAZIL / SOFTWARE DEVELOPMENT
                        </div>
                    </motion.div>
                </div>
            </div>

            <div className="border-t border-white/10">
                <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-5 lg:px-12">
                    <span className="font-mono text-[10px] tracking-widest text-[#77736D]">
                        CRAFTING DIGITAL SOLUTIONS
                    </span>
                    <span className="font-mono text-[10px] tracking-widest text-[#77736D]">
                        SCROLL TO EXPLORE ↓
                    </span>
                </div>
            </div>
        </section>
    );
}