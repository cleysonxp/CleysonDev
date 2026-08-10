"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import ProjectStatus from "./ProjectStatus";
import ProjectFeatures from "./ProjectFeatures";
import ProjectTech from "./ProjectTech";
import ProjectLinks from "./ProjectLinks";

type Project = {
    id: number;
    featured: boolean;
    title: string;
    category: string;
    status: string;
    description: string;
    image: string;
    technologies: string[];
    features: string[];
    github: string;
    demo: string;
};

interface ProjectCardProps {
    project: Project;
}

export default function ProjectCard({
    project,
}: ProjectCardProps) {
    return (
        <motion.article
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -8 }}
            viewport={{ once: true }}
            transition={{ duration: .6 }}
            className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl"
        >
            {/* Imagem */}

            <div className="relative aspect-video overflow-hidden">

                <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                />

                {/* Overlay */}

                <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-transparent" />

                {/* Categoria */}

                {/* <span className="absolute left-5 top-5 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300 backdrop-blur">

                    {project.category}

                </span> */}

                {/* Status */}

                {/* <div className="absolute right-5 top-5">

                    <ProjectStatus status={project.status} />

                </div> */}

            </div>

            {/* Conteúdo */}

            <div className="flex flex-1 flex-col p-8">

                <div className="mb-5 flex items-center justify-between gap-3">
                    <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
                        {project.category}
                    </span>

                    <ProjectStatus status={project.status} />
                </div>

                <h3 className="text-2xl font-bold text-white">

                    {project.title}

                </h3>

                <p className="mt-4 leading-7 text-zinc-400">

                    {project.description}

                </p>

                {/* Tecnologias */}

                <ProjectTech
                    technologies={project.technologies}
                />

                {/* Funcionalidades */}

                <ProjectFeatures
                    features={project.features}
                />

                {/* Links */}

                <ProjectLinks
                    github={project.github}
                    demo={project.demo}
                />

            </div>

        </motion.article>
    );
}