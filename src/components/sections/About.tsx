const highlights = [
    { value: "5+", label: "Anos desenvolvendo software" },
    { value: "Backend", label: "Principal área de atuação" },
    { value: "Full Stack", label: "Experiência profissional" },
];

export function About() {
    return (
        <section id="about" className="relative overflow-hidden border-t border-white/10 bg-[#141311]">
            <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10 lg:py-36">
                <div className="grid gap-16 lg:grid-cols-[0.65fr_1.35fr] lg:gap-24">
                    <div className="flex flex-col justify-between">
                        <div>
                            <p className="font-mono text-xs tracking-[0.25em] text-[#E36B3F]">
                                01 / SOBRE MIM
                            </p>

                            <h2 className="mt-8 max-w-xs text-4xl font-medium leading-[1.1] tracking-tight text-[#E7E2D8] sm:text-5xl">
                                Engenharia com <span className="font-serif italic text-[#E36B3F]">visão.</span>
                            </h2>
                        </div>

                        <div className="mt-12 hidden lg:block">
                            <div className="h-px w-16 bg-[#E36B3F]" />
                            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#77736D]">
                                Uma jornada de aprendizado contínuo
                            </p>
                        </div>
                    </div>

                    <div>
                        <p className="text-2xl font-light leading-relaxed tracking-tight text-[#E7E2D8] sm:text-3xl">
                            Sou desenvolvedor de software com aproximadamente cinco anos de experiência profissional na construção, manutenção e evolução de soluções de software.
                        </p>

                        <div className="mt-10 grid gap-6 border-l border-[#E36B3F]/40 pl-6 sm:pl-8">
                            <p className="text-base leading-[1.9] text-[#A39D93]">
                                Ao longo da minha trajetória, trabalhei com sistemas corporativos, aplicações backend, APIs REST e integrações entre sistemas, utilizando tecnologias como C#/.NET, PHP e bancos de dados relacionais. Também participei do desenvolvimento de aplicações Full Stack, atuando em diferentes camadas do desenvolvimento de software.
                            </p>

                            <p className="text-base leading-[1.9] text-[#A39D93]">
                                Meu principal foco é a engenharia backend, com atenção à construção de soluções confiáveis, de fácil manutenção e alinhadas às necessidades reais dos negócios. Também sigo ampliando meus conhecimentos em áreas como Python e Inteligência Artificial.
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
                        Trajetória / Filosofia
                    </span>
                    <span className="font-mono text-[10px] text-[#77736D]">
                        01 — 06
                    </span>
                </div>
            </div>
        </section>
    );
}