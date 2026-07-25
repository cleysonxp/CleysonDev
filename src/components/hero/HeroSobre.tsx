"use client";

import HeroBackground from "./HeroBackground";
import HeroPhoto from "./HeroPhoto";
import HeroText from "./HeroText";
import HeroScroll from "./HeroScroll";

export default function HeroSobre() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-dark"
    >
      {/* Background */}
      <HeroBackground />

      {/* Conteúdo */}
      <div className="relative z-20 mx-auto flex min-h-screen max-w-7xl items-center px-6 py-20 lg:px-10">

        <div className="grid w-full items-center gap-20 lg:grid-cols-2">

          {/* Texto */}
          <HeroText />

          {/* Foto */}
          <HeroPhoto />

        </div>

      </div>

      {/* Scroll */}

      <HeroScroll />
    </section>
  );
}