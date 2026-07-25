"use client";

import AboutCard from "./AboutCard";
import { Target } from "lucide-react";

export default function AboutGoals() {
  return (
    <AboutCard
      icon={<Target size={28} />}
      title="Objetivo Profissional"
    >
      <div className="grid gap-8 lg:grid-cols-2">

        <div>

          <p className="leading-7">
            Meu objetivo é atuar em projetos que valorizem qualidade de
            software, aprendizado contínuo e desenvolvimento de soluções
            modernas, escaláveis e que gerem impacto real para os usuários.
          </p>

          <p className="mt-5 leading-7">
            Busco evoluir constantemente como desenvolvedor Full Stack,
            aprofundando meus conhecimentos no ecossistema .NET,
            arquitetura de software e tecnologias Cloud.
          </p>

        </div>

        <div className="space-y-4">

          <GoalItem>
            Desenvolver aplicações escaláveis
          </GoalItem>

          <GoalItem>
            Evoluir em Cloud e Azure
          </GoalItem>

          <GoalItem>
            Participar de projetos desafiadores
          </GoalItem>

          <GoalItem>
            Compartilhar conhecimento
          </GoalItem>

          <GoalItem>
            Aprender continuamente
          </GoalItem>

        </div>

      </div>
    </AboutCard>
  );
}

type GoalItemProps = {
  children: React.ReactNode;
};

function GoalItem({ children }: GoalItemProps) {
  return (
    <div className="flex items-center gap-3">

      <div
        className="
          h-2.5
          w-2.5
          rounded-full
          bg-primary
          shadow-[0_0_10px_var(--primary)]
        "
      />

      <span>{children}</span>

    </div>
  );
}