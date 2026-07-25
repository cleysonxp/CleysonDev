"use client";

import AboutCard from "./AboutCard";
import { Cog } from "lucide-react";

const principles = [
  {
    title: "Código Limpo",
    description: "Priorizo legibilidade, organização e manutenção do código."
  },
  {
    title: "Arquitetura",
    description: "Estruturo aplicações pensando em escalabilidade e reutilização."
  },
  {
    title: "APIs REST",
    description: "Desenvolvimento de APIs seguras, documentadas e performáticas."
  },
  {
    title: "Boas Práticas",
    description: "Versionamento, padrões de projeto e qualidade de software."
  }
];

export default function AboutWork() {
  return (
    <AboutCard
      icon={<Cog size={28} />}
      title="Como trabalho"
    >
      <div className="space-y-5">

        {principles.map((item) => (
          <div
            key={item.title}
            className="flex gap-4"
          >
            <div
              className="
                mt-1
                h-3
                w-3
                rounded-full
                bg-primary
                shadow-[0_0_12px_var(--primary)]
              "
            />

            <div>

              <h4 className="font-semibold text-white">
                {item.title}
              </h4>

              <p className="mt-1 text-sm leading-6 text-zinc-400">
                {item.description}
              </p>

            </div>

          </div>
        ))}

      </div>
    </AboutCard>
  );
}