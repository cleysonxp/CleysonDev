export const projectsData = [
    {
        id: 1,

        featured: true,

        title: "World Cup",

        category: "Full Stack",

        status: "Concluído",

        description:
            "Aplicação Full Stack para consulta das Copas do Mundo, com suporte a múltiplos idiomas, estatísticas e gerenciamento de dados.",

        image: "/images/worldcup.png",

        technologies: [
            "Next.js",
            "React",
            "TypeScript",
            "ASP.NET Core",
            "PostgreSQL",
            "Tailwind CSS",
        ],

        features: [
            "Internacionalização (i18n)",
            "Dashboard das Copas",
            "Consumo de APIs",
            "CRUD completo",
            "Layout responsivo",
        ],

        github: "https://github.com/cleysonxp/world-cup-chronicles-api",

        demo: "https://world-cup-chronicles-two.vercel.app/",

    },

    {
        id: 2,

        featured: true,

        title: "EcoTec",

        category: "Full Stack",

        status: "Em desenvolvimento",

        description:
            "Sistema para denúncias ambientais, permitindo registrar ocorrências com localização, imagens e acompanhamento do processo.",

        image: "/images/ecotec.png",

        technologies: [
            "React",
            ".NET",
            "PostgreSQL",
            "Entity Framework",
            "JWT",
        ],

        features: [
            "Autenticação JWT",
            "Upload de imagens",
            "Cadastro de denúncias",
            "Painel administrativo",
            "Arquitetura em camadas",
        ],

        github: "https://github.com/cleysonxp/ECOTEC",

        demo: "",

    },

    {
        id: 3,

        featured: false,

        title: "PetDevShop",

        category: "Full Stack",

        status: "Concluído",

        description:
            "Sistema web para gerenciamento de um Pet Shop utilizando Server Side Rendering.",

        image: "/images/petdevshop.png",

        technologies: [
            "Node.js",
            "Express",
            "TypeScript",
            "Mustache",
        ],

        features: [
            "SSR",
            "Filtros",
            "Arquitetura MVC",
            "Rotas organizadas",
        ],

        github: "https://github.com/cleysonxp/PetDevShop_Node",

        demo: "",

    },

    {
        id: 4,

        featured: false,

        title: "API Filmes & Séries",

        category: "Back-End",

        status: "Concluído",

        description:
            "API REST desenvolvida em ASP.NET Core para gerenciamento de filmes e séries, com operações de cadastro, consulta, atualização e remoção de filmes, séries, atores e gêneros. O projeto utiliza Entity Framework Core para persistência de dados, SQL Server como banco de dados e Swagger/OpenAPI para documentação e testes dos endpoints.",

        image: "/images/cineflix.png",

        technologies: [
            "C#",
            "ASP.NET Core",
            "SQL Server",
        ],

        features: [
            "CRUD",
            "Swagger",
            "REST API",
            "Filtros",
        ],

        github: "https://github.com/cleysonxp/CineFlix_ASPNET",

        demo: "",

    },

    {
        id: 5,

        featured: false,

        title: "API Médica",

        category: "Back-End",

        status: "Concluído",

        description:
            "API REST desenvolvida em Java e Spring Boot para gerenciamento de consultas médicas, com cadastro e gerenciamento de médicos e pacientes, autenticação de usuários e agendamento de consultas. Utiliza Spring Data JPA, MySQL, Flyway, Spring Security e Swagger/OpenAPI.",

        image: "/images/api-medica.png",

        technologies: [
            "Java",
            "Spring Boot",
            "MySQL",
        ],

        features: [
            "CRUD",
            "DTOs",
            "Validações",
            "Agendamentos",
        ],

        github: "https://github.com/cleysonxp/springBoot/tree/main/api",

        demo: "",

    },

    {
        id: 6,

        featured: false,

        title: "Calculadora de IMC",

        category: "Front-End",

        status: "Projeto de Estudos",

        description:
            "Aplicação React para cálculo de IMC com feedback automático.",

        image: "/images/imc.png",

        technologies: [
            "React",
            "TypeScript",
            "CSS",
        ],

        features: [
            "Hooks",
            "Componentização",
            "Responsivo",
        ],

        github: "https://github.com/cleysonxp/react-calc-imc",

        demo: "https://cleysonxp.github.io/react-calc-imc/",

    },

    {
        id: 7,

        featured: false,

        title: "To-Do List",

        category: "Front-End",

        status: "Projeto de Estudos",

        description:
            "Gerenciador de tarefas utilizando React e LocalStorage.",

        image: "/images/todo.png",

        technologies: [
            "React",
            "Vite",
            "CSS",
        ],

        features: [
            "LocalStorage",
            "CRUD",
            "Componentização",
        ],

        github: "https://github.com/cleysonxp/lista_todo_react_vite",

        demo: "https://cleysonxp.github.io/lista_todo_react_vite/",

    },
];