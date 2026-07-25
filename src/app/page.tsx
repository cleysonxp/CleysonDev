"use client";

// import { Sobre } from "@/components/sections/Sobre";
// import { Formacao } from "@/components/sections/Formacao";
// import { Carreira } from "@/components/sections/Carreira";
// import { Skills } from "@/components/sections/Skills";
// import { Projetos } from "@/components/sections/Projetos";
// import { SobreDetalhado } from "@/components/sections/SobreDetalhado";

import HeroSobre from "@/components/hero/HeroSobre";
import About from "@/components/about/About";
import Education from "@/components/education/Education";
import Career from "@/components/career/Career";
import Skills from "@/components/skills/Skills";
import Projects from "@/components/projects/Projects";


export default function Home() {
  return (
    <main>
      {/* <Sobre /> */}
      <HeroSobre />
      <About />
      <Education />
      <Career />
      <Skills />
      <Projects />
      {/* <SobreDetalhado/> */}
      {/* <Formacao /> */}
      {/* <Carreira /> */}
      {/* <Skills /> */}
      {/* <Projetos /> */}
    </main>
  );
}

// projects/
// │
// ├── Projects.tsx
// ├── ProjectsHeader.tsx
// ├── ProjectsGrid.tsx
// ├── ProjectCard.tsx
// ├── ProjectFeatures.tsx
// ├── ProjectTech.tsx
// ├── ProjectLinks.tsx
// ├── ProjectStatus.tsx
// └── projectsData.ts