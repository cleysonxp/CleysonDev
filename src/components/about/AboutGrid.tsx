"use client";

import AboutWho from "./AboutWho";
import AboutStack from "./AboutStack";
import AboutWork from "./AboutWork";
import AboutLearning from "./AboutLearning";
import AboutGoals from "./AboutGoals";

export default function AboutGrid() {
    return (
        <div
            className="
    grid
    gap-6
    lg:grid-cols-6
  "
        >
            {/* Quem Sou */}

            <div className="lg:col-span-4">
                <AboutWho />
            </div>

            {/* Stack */}

            <div className="lg:col-span-2">
                <AboutStack />
            </div>

            {/* Trabalho */}

            <div className="lg:col-span-3">
                <AboutWork />
            </div>

            {/* Estudos */}

            <div className="lg:col-span-3">
                <AboutLearning />
            </div>

            {/* Objetivos */}

            <div className="lg:col-span-6">
                <AboutGoals />
            </div>

        </div>
    );
}