"use client";

import { Check, UserRound } from "lucide-react";
import AboutCard from "./AboutCard";

const qualities = [
  "Código limpo",
  "Aprendizado contínuo",
  "Resolução de problemas",
  "Trabalho em equipe",
];

export default function AboutWho() {
  return (
    <AboutCard
      icon={<UserRound size={28} />}
      title="Quem sou"
    >
      <p>
        Sou desenvolvedor <strong className="text-white">Full Stack</strong>,
        focado na construção de aplicações modernas utilizando
        <strong className="text-white"> .NET</strong>,
        <strong className="text-white"> React</strong> e
        <strong className="text-white"> Next.js</strong>.
      </p>

      <div className="mt-6 grid gap-3">

        {qualities.map((item) => (
          <div
            key={item}
            className="flex items-center gap-3"
          >
            <Check
              size={18}
              className="text-primary"
            />

            <span>{item}</span>
          </div>
        ))}

      </div>
    </AboutCard>
  );
}