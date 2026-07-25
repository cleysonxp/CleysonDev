"use client";

import SkillsHeader from "./SkillsHeader";
import SkillsGrid from "./SkillsGrid";
import SkillsStats from "./SkillsStats";

export default function Skills() {
    return (
        <section
            id="skills"
            className="relative overflow-hidden bg-dark py-32"
        >
            <div className="mx-auto max-w-7xl px-6 lg:px-10">

                <SkillsHeader />

                <SkillsStats />

                <SkillsGrid />

            </div>
        </section>
    );
}