"use client";

import FloatingBlobs from "./FloatingBlobs";
import Spotlight from "./Spotlight";
import HeroGrid from "../HeroGrid";

export default function HeroBackground() {
    return (
        <>
            {/* Cor base */}
            <div className="absolute inset-0 bg-dark" />

            {/* Aurora esquerda */}
            <div className="absolute left-[-250px] top-[-180px] h-[700px] w-[700px] rounded-full bg-cyan-500/10 blur-[170px]" />

            {/* Aurora direita */}
            <div className="absolute right-[-250px] bottom-[-250px] h-[700px] w-[700px] rounded-full bg-blue-500/10 blur-[180px]" />

            {/* Luz atrás da foto */}
            <div className="absolute right-[10%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-cyan-400/10 blur-[140px]" />

            {/* Luz atrás do texto */}
            <div className="absolute left-[10%] top-[35%] h-[320px] w-[320px] rounded-full bg-sky-500/10 blur-[120px]" />

            {/* Gradiente superior */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,.10),transparent_45%)]" />

            {/* Gradiente inferior */}
            <div className=" absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(14,165,233,.06),transparent_50%)]" />

            <FloatingBlobs />

            {/* Spotlight */}
            <Spotlight />

            {/* Grid */}
            <div className="absolute inset-0 opacity-40">
                <HeroGrid />
            </div>

            {/* Vinheta */}
            <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_55%,rgba(0,0,0,.45))]" />

        </>
    );
}