"use client";

import { educationData } from "./educationData";
import EducationCard from "./EducationCard";
import EducationLine from "./EducationLine";

export default function EducationTimeline() {
  return (
    <div className="relative mx-auto max-w-5xl">

      {/* Linha central */}

      <EducationLine />

      <div className="space-y-16">

        {educationData.map((education, index) => (
          <div key={education.id} className={` relative grid items-center gap-16 lg:grid-cols-2 `}>

            {/* Card Esquerda */}

            {index % 2 === 0 ? (
              <>
                <div className="relative flex justify-end pr-8">

                  <EducationCard education={education} />

                  <div className=" absolute right-0 top-1/2 h-px w-8 bg-cyan-400/50 " />

                </div>

                <div />
              </>
            ) : (
              <>
                <div />

                <div className="relative flex justify-start pl-8">

                  <div className=" absolute left-0 top-1/2 h-px w-8 bg-cyan-400/50"/>

                  <EducationCard education={education} />

                </div>
              </>
            )}

            {/* Nó */}
            <div className=" absolute left-1/2 top-1/2 hidden h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-dark bg-primary shadow-[0_0_20px_var(--primary)] lg:block " />

          </div>
        ))}

      </div>

    </div>
  );
}