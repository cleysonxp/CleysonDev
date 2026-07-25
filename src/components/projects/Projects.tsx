"use client";

import ProjectsHeader from "./ProjectsHeader";
import ProjectsGrid from "./ProjectsGrid";

export default function Projects() {
  return (
    <section
      id="projetos"
      className="relative overflow-hidden bg-dark-alt py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        <ProjectsHeader />

        <ProjectsGrid />

      </div>
    </section>
  );
}