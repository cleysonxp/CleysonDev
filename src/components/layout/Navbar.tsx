"use client";

import { motion } from "framer-motion";

const navigation = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Expertise", href: "#skills" },
    { label: "Education", href: "#education" },
];

export function Navbar() {
    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#101010]/85 backdrop-blur-xl">
            <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 lg:px-12">
                <a href="#" className="font-mono text-xl font-bold tracking-tighter text-[#E7E2D8]">
                    CS<span className="text-[#E36B3F]">.</span>
                </a>

                <div className="hidden items-center gap-8 md:flex">
                    {navigation.map((item) => (
                        <a key={item.href} href={item.href} className="text-xs tracking-wide text-[#A39D93] transition-colors duration-300 hover:text-[#E36B3F]">
                            {item.label}
                        </a>
                    ))}
                </div>

                <a href="#contact" className="group flex items-center gap-3 text-xs font-medium text-[#E7E2D8]">
                    <span className="hidden sm:inline">LET'S TALK</span>
                    <span className="flex h-9 w-9 items-center justify-center border border-[#E36B3F]/50 text-[#E36B3F] transition-all duration-300 group-hover:bg-[#E36B3F] group-hover:text-[#101010]">
                        ↗
                    </span>
                </a>
            </nav>
        </header>
    );
}