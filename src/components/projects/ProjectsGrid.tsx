"use client";

import { projectsData } from "./projectsData";
import ProjectCard from "./ProjectCard";

export default function ProjectsGrid() {
    const featured = projectsData.filter(project => project.featured);
    const others = projectsData.filter(project => !project.featured);

    return (
        <div className="space-y-10">

            {/* Projetos em destaque */}

            <div className="grid gap-8 lg:grid-cols-2">

                {featured.map(project => (
                    <ProjectCard
                        key={project.id}
                        project={project}
                    />
                ))}

            </div>

            {/* Demais projetos */}

            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

                {others.map(project => (
                    <ProjectCard
                        key={project.id}
                        project={project}
                    />
                ))}

            </div>

        </div>
    );
}