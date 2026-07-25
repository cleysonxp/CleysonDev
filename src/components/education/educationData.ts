import { GraduationCap, Code2, Network } from "lucide-react";

export const educationData = [
  {
    id: 1,
    course: "Técnico em Redes de Computadores",
    institution: "SENAI de Jandira – Professor Vicente Amato",
    period: "2017 — 2019",
    status: "Concluído",
    description:
      "Fundamentos de redes, infraestrutura, servidores e administração de ambientes computacionais.",
    icon: Network,
  },
  {
    id: 2,
    course: "Técnico em Desenvolvimento de Sistemas",
    institution: "SENAI de Jandira – Professor Vicente Amato",
    period: "2019 — 2020",
    status: "Concluído",
    description:
      "Desenvolvimento de software, banco de dados, orientação a objetos e desenvolvimento web.",
    icon: Code2,
  },
  {
    id: 3,
    course: "Bacharelado em Sistemas de Informação",
    institution: "Universidade Paulista (UNIP)",
    period: "2023 — Atual",
    status: "Em andamento",
    description:
      "Engenharia de Software, arquitetura, banco de dados, análise de sistemas e desenvolvimento Full Stack.",
    icon: GraduationCap,
  },
];