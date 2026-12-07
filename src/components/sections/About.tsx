const highlights = [
    { value: "5+", label: "Years building software" },
    { value: "Backend", label: "Primary engineering focus" },
    { value: "Full Stack", label: "Professional experience" },
];

export function About() {
    return (
        <section id="about" className="relative overflow-hidden border-t border-white/10 bg-[#141311]">
            <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
                <div className="grid gap-16 lg:grid-cols-[0.65fr_1.35fr] lg:gap-24">
                    <div className="flex flex-col justify-between">
                        <div>
                            <p className="font-mono text-xs tracking-[0.25em] text-[#E36B3F]">
                                01 / ABOUT ME
                            </p>

                            <h2 className="mt-8 max-w-xs text-4xl font-medium leading-[1.1] tracking-tight text-[#E7E2D8] sm:text-5xl">
                                Engineering with <span className="font-serif italic text-[#E36B3F]">perspective.</span>
                            </h2>
                        </div>

                        <div className="mt-12 hidden lg:block">
                            <div className="h-px w-16 bg-[#E36B3F]" />
                            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#77736D]">
                                A continuous learning journey
                            </p>
                        </div>
                    </div>

                    <div>
                        <p className="text-2xl font-light leading-relaxed tracking-tight text-[#E7E2D8] sm:text-3xl">
                            I'm a Software Engineer with approximately five years of professional experience building, maintaining and evolving software solutions.
                        </p>

                        <div className="mt-10 grid gap-6 border-l border-[#E36B3F]/40 pl-6 sm:pl-8">
                            <p className="text-base leading-[1.9] text-[#A39D93]">
                                Throughout my career, I've worked with corporate systems, backend applications, REST APIs and integrations, using technologies such as C#/.NET, PHP and relational databases. I've also contributed to full stack applications, working across different layers of software development.
                            </p>

                            <p className="text-base leading-[1.9] text-[#A39D93]">
                                My main focus is backend engineering, building solutions that are reliable, maintainable and aligned with real business needs. I'm also continuously expanding my knowledge in areas such as Python and Artificial Intelligence.
                            </p>
                        </div>

                        <div className="mt-20 grid grid-cols-1 border-t border-white/10 sm:grid-cols-3">
                            {highlights.map((item, index) => (
                                <div key={item.label} className={`py-7 ${index > 0 ? "sm:border-l sm:border-white/10 sm:pl-7" : ""} ${index < 2 ? "border-b border-white/10 sm:border-b-0" : ""}`}>
                                    <p className="text-3xl font-medium tracking-tight text-[#E7E2D8]">
                                        {item.value}
                                    </p>
                                    <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#77736D]">
                                        {item.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-24 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#77736D]">
                        Background / Philosophy
                    </span>
                    <span className="font-mono text-[10px] text-[#77736D]">
                        01 — 06
                    </span>
                </div>
            </div>
        </section>
    );
}