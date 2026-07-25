"use client";

import SkillStat from "./SkillStat";
import {
    Code2,
    Briefcase,
    FolderGit2,
    GraduationCap,
} from "lucide-react";

export default function SkillsStats() {
    return (
        <div className="mb-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            <SkillStat
                icon={Code2}
                value="20+"
                label="Tecnologias"
            />

            <SkillStat
                icon={Briefcase}
                value="4+"
                label="Anos Programando"
            />

            <SkillStat
                icon={FolderGit2}
                value="10+"
                label="Projetos Desenvolvidos"
            />

            <SkillStat
                icon={GraduationCap}
                value="7º"
                label="Semestre SI"
            />

        </div>
    );
}