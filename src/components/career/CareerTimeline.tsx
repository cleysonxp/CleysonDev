"use client";

import CareerCard from "./CareerCard";
import { careerData } from "./careerData";
import EducationLine from "../education/EducationLine";

export default function CareerTimeline() {
    return (
        <div className="relative mx-auto max-w-6xl">

            {/* Linha central */}

            <EducationLine />

            <div className="space-y-20">

                {careerData.map((career, index) => (
                    <div
                        key={career.id}
                        className="relative grid items-center gap-16 lg:grid-cols-2"
                    >

                        {index % 2 === 0 ? (
                            <>
                                {/* Card Esquerda */}

                                <div className="relative flex justify-end pr-8">

                                    <CareerCard career={career} />

                                    <div className="absolute right-0 top-1/2 h-px w-8 -translate-y-1/2 bg-cyan-400/50" />

                                </div>

                                <div />
                            </>
                        ) : (
                            <>
                                <div />

                                {/* Card Direita */}

                                <div className="relative flex justify-start pl-8">

                                    <div className="absolute left-0 top-1/2 h-px w-8 -translate-y-1/2 bg-cyan-400/50" />

                                    <CareerCard career={career} />

                                </div>
                            </>
                        )}

                        {/* Nó */}

                        <div className="absolute left-1/2 top-1/2 hidden h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-dark bg-primary shadow-[0_0_20px_var(--primary)] lg:block" />

                    </div>
                ))}

            </div>

        </div>
    );
}