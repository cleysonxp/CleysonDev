"use client";

import EducationHeader from "./EducationHeader";
import EducationTimeline from "./EducationTimeline";

export default function Education() {
  return (
    <section id="formacao" className="relative overflow-hidden bg-dark-alt py-32" >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        <EducationHeader />

        <EducationTimeline />

      </div>
    </section>
  );
}