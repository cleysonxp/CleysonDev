"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X, Github } from "lucide-react";

const gardulaFeatures = [
    "Account and current balance management",
    "Credit card and invoice management",
    "Income and expense transactions",
    "Transfers between accounts",
    "Credit card invoice payments",
];

const gardulaTechnologies = [
    "C#", ".NET 8", "ASP.NET Core Web API", "Entity Framework Core", "MySQL", "JWT", "Unit Testing",
];

const architecture = [
    { name: "API", description: "HTTP endpoints & controllers" },
    { name: "Application", description: "Use cases & orchestration" },
    { name: "Domain", description: "Entities & business rules" },
    { name: "Infrastructure", description: "Persistence & integrations" },
];

const projects = [
    {
        number: "01",
        name: "World Cup",
        category: "FULL STACK",
        status: "COMPLETED",
        description: "A full stack application dedicated to the history of FIFA World Cups, featuring historical data, statistics and an interactive experience.",
        features: [
            "Internationalization with 18 languages",
            "World Cup dashboard",
            "API consumption",
            "CRUD operations",
            "Responsive layout",
        ],
        technologies: ["Next.js", "React", "TypeScript", "ASP.NET Core", "PostgreSQL", "Tailwind CSS"],
        image: "/images/projects/project-1.png",
        imageAlt: "World Cup Chronicles application",
        repository: "https://github.com/cleysonxp/world-cup-chronicles-api",
    },
    {
        number: "02",
        name: "EcoTec",
        category: "FULL STACK",
        status: "IN DEVELOPMENT",
        description: "An environmental reporting platform developed to help users register and manage environmental incidents.",
        features: [
            "Mobile application",
            "Environmental report registration",
            "Image uploads",
            "Backend API",
        ],
        technologies: ["React Native", "Expo", "C#", ".NET", "MySQL"],
        image: "/images/projects/project-2.png",
        imageAlt: "EcoTec environmental reporting application",
        repository: "https://github.com/cleysonxp/ECOTEC",
    },
    {
        number: "03",
        name: "PetDevShop",
        category: "FULL STACK",
        status: "COMPLETED",
        description: "A web application for managing a pet shop, built with server-side rendering and organized backend routes.",
        features: [
            "Server-side rendering",
            "Filters",
            "MVC architecture",
            "Organized routes",
        ],
        technologies: ["Node.js", "Express", "TypeScript", "Mongoose"],
        image: "/images/projects/project-3.png",
        imageAlt: "PetDevShop application",
        repository: "https://github.com/cleysonxp/PetDevShop_Node",
    },
    {
        number: "04",
        name: "API Filmes & Séries",
        category: "BACKEND",
        status: "COMPLETED",
        description: "A REST API developed with ASP.NET Core for managing movies and TV series, using Entity Framework Core for data persistence.",
        features: [
            "CRUD operations",
            "Swagger documentation",
            "REST endpoints",
            "Data persistence",
        ],
        technologies: ["C#", "ASP.NET Core", "Entity Framework Core", "SQL Server", "Swagger"],
        image: "/images/projects/project-4.png",
        imageAlt: "CineFlix API project",
        repository: "https://github.com/cleysonxp/CineFlix_ASPNET",
    },
    {
        number: "05",
        name: "API Médica",
        category: "BACKEND",
        status: "COMPLETED",
        description: "A backend project developed with Java and Spring Boot, focused on API development.",
        features: [
            "REST API",
            "Java backend development",
            "Spring Boot",
        ],
        technologies: ["Java", "Spring Boot", "MySQL"],
        image: "/images/projects/project-5.png",
        imageAlt: "Medical API project",
        repository: "https://github.com/cleysonxp/springBoot/tree/main/api",
    },
];

type Project = (typeof projects)[number];

function ProjectCard({
    project,
    onClick,
}: {
    project: Project;
    onClick: () => void;
}) {
    const isInDevelopment = project.status === "IN DEVELOPMENT";

    return (
        <motion.button
            type="button"
            onClick={onClick}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.25 }}
            className="group flex w-[min(82vw,360px)] shrink-0 snap-start flex-col self-stretch text-left"
        >
            <div className="relative aspect-[16/10] overflow-hidden border border-white/10 bg-[#191816]">
                <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 82vw, 360px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101010]/70 via-transparent to-transparent" />

                <span className="absolute bottom-4 left-4 font-mono text-[10px] tracking-[0.2em] text-white/90">
                    PROJECT / {project.number}
                </span>

                <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-white/20 bg-[#101010]/70 text-white transition-colors group-hover:border-[#E36B3F] group-hover:bg-[#E36B3F]">
                    <ArrowUpRight size={16} />
                </span>
            </div>

            <div className="flex flex-1 flex-col border-x border-b border-white/10 bg-[#101010] p-5 transition-colors duration-300 group-hover:border-[#E36B3F]/40 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#E36B3F]">
                        {project.category}
                    </span>
                    <span className={`font-mono text-[9px] tracking-wider ${isInDevelopment ? "text-amber-400" : "text-[#8FBA9A]"}`}>
                        {project.status}
                    </span>
                </div>

                <h3 className="mt-5 text-2xl font-medium tracking-tight text-[#E7E2D8] transition-colors group-hover:text-[#E36B3F]">
                    {project.name}<span className="text-[#E36B3F]">.</span>
                </h3>

                <p className="mt-3 line-clamp-2 min-h-[3rem] text-xs leading-relaxed text-[#A39D93]">
                    {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-x-3 gap-y-2">
                    {project.technologies.slice(0, 4).map((technology) => (
                        <span key={technology} className="font-mono text-[10px] text-[#C1BBB1]">
                            {technology}
                        </span>
                    ))}
                    {project.technologies.length > 4 && (
                        <span className="font-mono text-[10px] text-[#77736D]">
                            +{project.technologies.length - 4}
                        </span>
                    )}
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-5 mt-6">
                    <span className="text-xs text-[#A39D93] transition-colors group-hover:text-[#E7E2D8]">
                        Explore project
                    </span>
                    <ArrowUpRight size={15} className="text-[#E36B3F]" />
                </div>
            </div>
        </motion.button>
    );
}

function ProjectDetails({
    project,
    onClose,
}: {
    project: Project;
    onClose: () => void;
}) {
    return (
        <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
        >
            <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-dialog-title"
                initial={{ opacity: 0, y: 25, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 15, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                onClick={(event) => event.stopPropagation()}
                className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-white/15 bg-[#141311] p-6 sm:p-10"
            >
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close project details"
                    className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center border border-white/15 text-[#A39D93] transition-colors hover:border-[#E36B3F] hover:text-[#E36B3F]"
                >
                    <X size={17} />
                </button>

                <p className="font-mono text-[10px] tracking-[0.2em] text-[#E36B3F]">
                    PROJECT / {project.number} — {project.category}
                </p>

                <h3 id="project-dialog-title" className="mt-6 pr-10 text-4xl font-medium tracking-tight text-[#E7E2D8] sm:text-5xl">
                    {project.name}<span className="text-[#E36B3F]">.</span>
                </h3>

                <div className="relative mt-8 aspect-[16/9] overflow-hidden border border-white/10 bg-[#191816]">
                    <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 700px"
                        className="object-cover"
                    />
                </div>

                <p className="mt-8 text-sm leading-[1.9] text-[#C1BBB1]">
                    {project.description}
                </p>

                <div className="mt-10 grid gap-10 sm:grid-cols-2">
                    <div>
                        <p className="font-mono text-[10px] tracking-[0.18em] text-[#77736D]">
                            KEY FEATURES
                        </p>
                        <ul className="mt-5 space-y-3">
                            {project.features.map((feature) => (
                                <li key={feature} className="flex gap-3 text-xs leading-relaxed text-[#C1BBB1]">
                                    <span className="text-[#E36B3F]">↗</span>
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <p className="font-mono text-[10px] tracking-[0.18em] text-[#77736D]">
                            TECHNOLOGIES
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2">
                            {project.technologies.map((technology) => (
                                <span key={technology} className="border border-white/10 px-3 py-2 font-mono text-[10px] text-[#C1BBB1]">
                                    {technology}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-10 border-t border-white/10 pt-7">
                    <a
                        href={project.repository}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 text-sm text-[#E7E2D8] transition-colors hover:text-[#E36B3F]"
                    >
                        <Github size={17} />
                        View source code
                        <ArrowUpRight size={15} />
                    </a>
                </div>
            </motion.div>
        </motion.div>
    );
}

export function Projects() {
    const carouselRef = useRef<HTMLDivElement>(null);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    const scrollCarousel = (direction: "left" | "right") => {
        if (!carouselRef.current) return;

        carouselRef.current.scrollBy({
            left: direction === "right" ? 390 : -390,
            behavior: "smooth",
        });
    };

    return (
        <section id="projects" className="overflow-hidden border-t border-white/10 bg-[#141311]">
            <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-28">
                <div className="flex flex-wrap items-end justify-between gap-8">
                    <div>
                        <p className="font-mono text-xs tracking-[0.25em] text-[#E36B3F]">
                            03 / SELECTED WORK
                        </p>
                        <h2 className="mt-7 text-4xl font-medium tracking-tight text-[#E7E2D8] sm:text-5xl">
                            Built with <span className="font-serif italic text-[#E36B3F]">purpose.</span>
                        </h2>
                    </div>

                    <p className="max-w-md text-sm leading-relaxed text-[#A39D93]">
                        A selection of projects that reflect my approach to software engineering, technical problem-solving and continuous learning.
                    </p>
                </div>

                {/* Featured project */}
                <article className="mt-16 border-y border-white/15">
                    <div className="grid gap-10 py-9 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14 lg:py-11">
                        <div>
                            <div className="flex flex-wrap items-center gap-3">
                                <span className="font-mono text-[10px] tracking-[0.18em] text-[#E36B3F]">
                                    FEATURED PROJECT / 01
                                </span>
                                <span className="h-px w-7 bg-[#E36B3F]/50" />
                                <span className="font-mono text-[9px] text-[#77736D]">
                                    PERSONAL PROJECT
                                </span>
                            </div>

                            <h3 className="mt-7 text-6xl font-medium tracking-[-0.06em] text-[#E7E2D8] sm:text-7xl">
                                Gardula<span className="text-[#E36B3F]">.</span>
                            </h3>

                            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A39D93]">
                                Personal Finance Management System
                            </p>

                            <p className="mt-7 max-w-lg text-base leading-relaxed text-[#E7E2D8]">
                                A personal finance application designed to bring accounts, credit cards, transactions and transfers together in one place.
                            </p>

                            <p className="mt-3 max-w-lg text-sm leading-[1.8] text-[#A39D93]">
                                I developed the backend with C# and .NET 8, applying a layered architecture and focusing on business rules, data consistency and maintainable code.
                            </p>

                            <div className="mt-8 flex flex-wrap items-center gap-6">
                                <a
                                    href="https://github.com/cleysonxp/Gardula-backend"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex items-center gap-3 text-sm font-medium text-[#E7E2D8] transition-colors hover:text-[#E36B3F]"
                                >
                                    Explore source code
                                    <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                                </a>
                                <span className="font-mono text-[10px] uppercase tracking-wider text-[#77736D]">
                                    C# / .NET 8
                                </span>
                            </div>
                        </div>

                        <div className="min-w-0">
                            <div className="relative overflow-hidden border border-white/10 bg-[#101010] p-2">
                                <Image
                                    src="/images/projects/gardula-cards.png"
                                    alt="Gardula — Credit Card Management dashboard"
                                    width={1536}
                                    height={1024}
                                    priority
                                    className="h-auto w-full object-contain"
                                    sizes="(max-width: 1024px) 100vw, 55vw"
                                />
                            </div>
                            <div className="mt-3 flex items-center justify-between">
                                <span className="font-mono text-[9px] tracking-[0.18em] text-[#A39D93]">
                                    01 / CREDIT CARD MANAGEMENT
                                </span>
                                <span className="font-mono text-[9px] text-[#77736D]">
                                    GARDULA
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Compact project information */}
                    <div className="grid gap-8 border-t border-white/10 py-8 lg:grid-cols-[1fr_1fr_0.8fr] lg:gap-10">
                        <div>
                            <p className="font-mono text-[9px] tracking-[0.18em] text-[#77736D]">
                                CORE CAPABILITIES
                            </p>
                            <ul className="mt-4 space-y-2.5">
                                {gardulaFeatures.map((feature, index) => (
                                    <li key={feature} className="flex items-start gap-3 text-xs leading-relaxed text-[#C1BBB1]">
                                        <span className="font-mono text-[10px] text-[#E36B3F]">
                                            0{index + 1}
                                        </span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <p className="font-mono text-[9px] tracking-[0.18em] text-[#77736D]">
                                LAYERED ARCHITECTURE
                            </p>
                            <div className="mt-4 grid grid-cols-2 gap-2">
                                {architecture.map((layer, index) => (
                                    <div key={layer.name} className="border border-white/10 bg-[#101010] p-3">
                                        <span className="font-mono text-[9px] text-[#E36B3F]">
                                            0{index + 1}
                                        </span>
                                        <p className="mt-1.5 text-xs font-medium text-[#E7E2D8]">
                                            {layer.name}
                                        </p>
                                        <p className="mt-1 text-[10px] leading-relaxed text-[#77736D]">
                                            {layer.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <p className="font-mono text-[9px] tracking-[0.18em] text-[#77736D]">
                                TECHNOLOGY STACK
                            </p>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {gardulaTechnologies.map((technology) => (
                                    <span key={technology} className="border border-white/10 px-2.5 py-2 font-mono text-[9px] text-[#C1BBB1]">
                                        {technology}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </article>

                {/* Other projects carousel */}
                <div className="mt-20 border-t border-white/15 pt-9">
                    <div className="mb-9 flex flex-wrap items-end justify-between gap-6">
                        <div>
                            <p className="font-mono text-[10px] tracking-[0.2em] text-[#E36B3F]">
                                02 / MORE PROJECTS
                            </p>
                            <h3 className="mt-5 text-3xl font-medium tracking-tight text-[#E7E2D8] sm:text-4xl">
                                Different challenges. <span className="font-serif italic text-[#E36B3F]">Different solutions.</span>
                            </h3>
                            <p className="mt-3 text-sm text-[#A39D93]">
                                Explore other projects and technical experiences.
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                onClick={() => scrollCarousel("left")}
                                aria-label="Previous projects"
                                className="flex h-11 w-11 items-center justify-center border border-white/15 text-[#E7E2D8] transition-colors hover:border-[#E36B3F] hover:text-[#E36B3F]"
                            >
                                <ArrowLeft size={17} />
                            </button>
                            <button
                                type="button"
                                onClick={() => scrollCarousel("right")}
                                aria-label="Next projects"
                                className="flex h-11 w-11 items-center justify-center border border-white/15 text-[#E7E2D8] transition-colors hover:border-[#E36B3F] hover:text-[#E36B3F]"
                            >
                                <ArrowRight size={17} />
                            </button>
                        </div>
                    </div>

                    <div
                        ref={carouselRef}
                        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    >
                        {projects.map((project, index) => (
                            <motion.div
                                key={project.number}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.45, delay: index * 0.06 }}
                                className="flex"
                            >
                                <ProjectCard
                                    project={project}
                                    onClick={() => setSelectedProject(project)}
                                />
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                        <span className="font-mono text-[10px] tracking-[0.15em] text-[#77736D]">
                            DRAG OR USE ARROWS TO EXPLORE
                        </span>
                        <span className="font-mono text-[10px] text-[#77736D]">
                            05 PROJECTS
                        </span>
                    </div>
                </div>

                <div className="mt-20 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#77736D]">
                        Selected work / Projects
                    </span>
                    <span className="font-mono text-[10px] text-[#77736D]">
                        03 — 06
                    </span>
                </div>
            </div>

            <AnimatePresence>
                {selectedProject && (
                    <ProjectDetails
                        project={selectedProject}
                        onClose={() => setSelectedProject(null)}
                    />
                )}
            </AnimatePresence>
        </section>
    );
}