"use client";

import AboutCard from "./AboutCard";
import { BookOpen } from "lucide-react";

const learning = [
  {
    title: "Azure",
    description: "Aprofundando conhecimentos em serviços cloud e deploy de aplicações.",
  },
  {
    title: "Docker",
    description: "Containerização para ambientes consistentes e escaláveis.",
  },
  {
    title: "Inglês",
    description: "Evoluindo a comunicação para atuar em projetos internacionais.",
  },
  {
    title: "Clean Architecture",
    description: "Boas práticas para construir sistemas organizados e de fácil manutenção.",
  },
];

export default function AboutLearning() {
  return (
    <AboutCard
      icon={<BookOpen size={28} />}
      title="Atualmente estudando"
    >
      <div className="space-y-5">
        {learning.map((item) => (
          <div key={item.title}>
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-white">
                {item.title}
              </h4>

              <span className="text-xs text-primary">
                Em progresso
              </span>
            </div>

            <p className="mt-1 text-sm leading-6 text-zinc-400">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </AboutCard>
  );
}