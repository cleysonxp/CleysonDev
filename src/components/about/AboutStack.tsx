"use client";

import AboutCard from "./AboutCard";
import { Code2 } from "lucide-react";

const backend = [
  ".NET",
  "ASP.NET Core",
  "Entity Framework",
  "PHP",
];

const frontend = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
];

const database = [
  "SQL Server",
  "PostgreSQL",
  "MySQL",
  "Oracle",
];

export default function AboutStack() {
  return (
    <AboutCard
      icon={<Code2 size={28} />}
      title="Minha Stack"
    >
      <StackGroup
        title="Back-end"
        items={backend}
      />

      <StackGroup
        title="Front-end"
        items={frontend}
      />

      <StackGroup
        title="Banco de Dados"
        items={database}
      />
    </AboutCard>
  );
}

type StackGroupProps = {
  title: string;
  items: string[];
};

function StackGroup({
  title,
  items,
}: StackGroupProps) {
  return (
    <div className="mb-6">

      <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500">
        {title}
      </h4>

      <div className="flex flex-wrap gap-2">

        {items.map((item) => (
          <span
            key={item}
            className="
              rounded-full
              border
              border-cyan-500/20
              bg-cyan-500/10
              px-3
              py-1
              text-sm
              text-cyan-300
              transition-all
              duration-300
              hover:scale-105
              hover:border-cyan-400/40
              hover:bg-cyan-500/20
            "
          >
            {item}
          </span>
        ))}

      </div>

    </div>
  );
}