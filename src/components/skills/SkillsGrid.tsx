"use client";

import { skillsData } from "./skillsData";
import SkillCard from "./SkillCard";

export default function SkillsGrid() {
    return (
        <div className="grid gap-8 lg:grid-cols-3">
            {skillsData.map((category) => (
                <SkillCard
                    key={category.id}
                    category={category}
                />
            ))}
        </div>
    );
}