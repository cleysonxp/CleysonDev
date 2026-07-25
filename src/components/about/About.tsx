"use client";

import AboutHeader from "./AboutHeader";
import AboutGrid from "./AboutGrid";

export default function About() {
  return (
    <section
      id="sobre"
      className="
        relative
        overflow-hidden
        bg-dark
        py-32
      "
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        <AboutHeader />

        <AboutGrid />

      </div>
    </section>
  );
}