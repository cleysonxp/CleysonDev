"use client";

interface ProjectStatusProps {
    status: string;
}

export default function ProjectStatus({
    status,
}: ProjectStatusProps) {
    const statusMap = {
        "Concluído": {
            color:
                "border-emerald-500/20 bg-emerald-500/10 text-emerald-300",
            label: "Concluído",
        },

        "Em desenvolvimento": {
            color:
                "border-amber-500/20 bg-amber-500/10 text-amber-300",
            label: "Em desenvolvimento",
        },

        "Projeto de Estudos": {
            color:
                "border-sky-500/20 bg-sky-500/10 text-sky-300",
            label: "Projeto de Estudos",
        },
    };

    const current =
        statusMap[status as keyof typeof statusMap] ??
        statusMap["Projeto de Estudos"];

    return (
        <span
            className={`rounded-full border px-3 py-1 text-xs font-medium backdrop-blur ${current.color}`}
        >
            {current.label}
        </span>
    );
}