import { links, stacks } from "./shared"
import type { Content } from "./types"

export const es: Content = {
  locale: "es",
  meta: {
    title: "Gianluca Sciabarrasi — Software Engineer Full Stack",
    description:
      "Portfolio de Gianluca Sciabarrasi, Software Engineer Full Stack en Santa Fe, Argentina. Sistemas a medida con React, Next.js, TypeScript, Node.js y AWS. Preguntale a su asistente IA.",
    ogDescription: "Construyo software que simplifica el día a día de quienes lo usan.",
    ogLocale: "es_AR",
  },
  role: "Software Engineer · Full Stack",
  navItems: [
    { id: "sobre-mi", label: "Sobre mí" },
    { id: "experiencia", label: "Experiencia" },
    { id: "proyectos", label: "Proyectos" },
    { id: "stack", label: "Stack" },
    { id: "formacion", label: "Formación" },
    { id: "asistente", label: "Asistente IA" },
    { id: "contacto", label: "Contacto" },
  ],
  impactStats: [
    { value: "+750", label: "usuarios alcanzados sumando todos mis proyectos" },
    { value: "~300", label: "turnos por mes gestionados con MediTurno" },
    { value: "~200", label: "participantes activos en el Prode del Mundial" },
    { value: "3", label: "proyectos freelance en producción" },
  ],
  about: {
    paragraphs: [
      "Lo que más me motiva de mi trabajo es detectar tareas manuales, repetitivas o desordenadas y transformarlas en procesos simples y automatizados.",
      "Creo que el buen software no empieza por la tecnología sino por escuchar a las personas que lo van a usar: entender su rutina, dónde pierden tiempo y qué necesitan para trabajar mejor. Con esa mirada busco que cada sistema genere un impacto concreto, ya sea ahorrar horas de trabajo administrativo, ordenar la información o abrir nuevas formas de llegar a clientes y comunidades.",
    ],
    principles: [
      {
        title: "Escuchar primero",
        text: "Trabajo en contacto directo con quien va a usar el sistema. Las demos frecuentes y el feedback temprano guían cada decisión.",
      },
      {
        title: "Automatizar lo repetitivo",
        text: "Busco dónde se pierde tiempo — planillas, registros manuales, procesos desordenados — y lo convierto en un flujo simple.",
      },
      {
        title: "Ciclo completo",
        text: "Desarrollo, QA, deploy y soporte. Entender cómo vive el usuario final una funcionalidad me hace construirla mejor.",
      },
    ],
  },
  experiences: [
    {
      role: "Software Engineer · Full Stack Development",
      company: "Crombie",
      client: "NFTYDoor",
      clientDescription:
        "Fintech / LendTech del mercado inmobiliario de Estados Unidos que ofrece préstamos hipotecarios a propietarios.",
      period: "Sep. 2025 – Jul. 2026",
      modality: "Staffing para cliente internacional",
      bullets: [
        "Desarrollé y mantuve nuevas funcionalidades, fixes y refactors, tanto en frontend como en soluciones serverless de backend con React, Next.js, TypeScript, JavaScript y MongoDB.",
        "Implementé y mantuve servicios de AWS Cognito, Lambda, S3 y CloudWatch para autenticación, procesamiento serverless, almacenamiento y monitoreo en producción.",
        "Construí interfaces siguiendo los diseños y especificaciones del equipo de UX/UI en Figma.",
        "Trabajé bajo Scrum: sprints, dailies y demos con el cliente para presentar avances.",
        "Realicé QA manual previo a cada release, detectando y reportando incidencias antes de producción.",
        "Fui punto de contacto de Service Desk, analizando y resolviendo incidentes reportados por usuarios finales.",
      ],
      stack: stacks.nftydoor,
    },
  ],
  recommendation: {
    date: "30 de julio de 2026",
    summary:
      "Carta de recomendación emitida por el área de Recursos Humanos de Crombie al finalizar el proyecto.",
  },
  projects: [
    {
      slug: "prode-mundial",
      name: "Prode del Mundial 2026",
      client: "Club Atlético Belgrano de Coronda",
      category: "Comunidad · Recaudación",
      period: "Jun. – Jul. 2026",
      problem:
        "El club necesitaba una forma atractiva de recaudar fondos y mantener activa a su comunidad durante el Mundial.",
      solution:
        "Una plataforma de pronósticos vinculada a la venta de rifas del club: registra las predicciones de todos los partidos y calcula automáticamente un ranking donde los tres primeros obtienen premios.",
      impact: { value: "~200", label: "participantes activos" },
      highlights: [
        "Pronósticos para todos los partidos del Mundial",
        "Ranking calculado automáticamente",
        "Integrado a la venta de rifas del club",
      ],
      stack: stacks.prode,
    },
    {
      slug: "mediturno",
      name: "MediTurno",
      client: "Consultorio médico privado · Santa Fe",
      category: "Salud",
      period: "Abr. 2022 – Dic. 2025",
      problem:
        "Cada médico tenía que anotar a mano los datos de todos los pacientes que llegaban a la consulta.",
      solution:
        "Desarrollada junto a los médicos del consultorio: el paciente solicita el turno con el profesional de su preferencia y carga toda su información. El médico solo tiene que aceptar la solicitud.",
      impact: { value: "~300", label: "solicitudes de turno por mes" },
      highlights: [
        "Eliminó el registro manual de pacientes",
        "Elección del profesional por parte del paciente",
        "El médico solo acepta la solicitud de turno",
      ],
      stack: stacks.mediturno,
    },
    {
      slug: "chiozzi",
      name: "Sitio corporativo + CMS propio",
      client: "Industria Gráfica Eduardo Chiozzi S.A.",
      category: "Corporativo · Marketing",
      period: "Feb. 2024 – Jun. 2025",
      problem:
        "La empresa necesitaba renovar y fortalecer su imagen, y que su equipo de Marketing pudiera publicar contenido sin depender de terceros.",
      solution:
        "Diseñé desde cero la UI/UX y la arquitectura de un sitio corporativo de 5 rutas, con módulo de blog y un dashboard CMS propio. Trabajé a la par del equipo de Marketing con demos semanales.",
      impact: { value: "~250", label: "visitantes por mes" },
      highlights: [
        "Dashboard CMS a medida, sin CMS externo",
        "Backend con Next.js API Routes",
        "Deploy en VPS de DonWeb con PM2 y Nginx",
      ],
      stack: stacks.chiozzi,
      repo: links.chiozziRepo,
    },
  ],
  skillGroups: [
    {
      category: "Frontend",
      skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS / SCSS", "Tailwind CSS", "Bootstrap"],
    },
    {
      category: "Backend",
      skills: ["Node.js", "NestJS", "Java", "Spring Boot", "Next.js API Routes", "Serverless", "Prisma ORM"],
    },
    {
      category: "Bases de datos",
      skills: ["MongoDB", "PostgreSQL", "MySQL"],
    },
    {
      category: "Cloud & DevOps",
      skills: ["AWS Cognito", "AWS Lambda", "AWS S3", "AWS CloudWatch", "Docker", "GCP", "Nginx", "PM2", "VPS"],
    },
    {
      category: "Testing & herramientas",
      skills: ["Jest", "QA manual", "Git", "GitHub", "Bitbucket", "Jira", "Figma", "Trello"],
    },
    {
      category: "Metodologías",
      skills: ["Scrum", "Agile"],
    },
  ],
  education: [
    {
      title: "Tecnicatura en Desarrollo de Software",
      place: "ICOP",
      period: "2026 – actualidad",
      note: "Finalización estimada: 2029",
      current: true,
    },
    {
      title: "Universidad Java – Cero a Experto (+155 horas)",
      place: "Udemy",
      period: "Jul. – Sep. 2026",
      certificate: links.javaCertificate,
    },
    {
      title: "Serverless en Español con AWS y Serverless Framework",
      place: "Udemy",
      period: "Sep. 2025",
      certificate: links.serverlessCertificate,
    },
    {
      title: "Crombie Code Academy — NestJS & AWS",
      place: "Crombie",
      period: "Oct. 2024 – Abr. 2025",
      note: "Bootcamp de backend, AWS, Git, trabajo colaborativo y metodologías ágiles.",
    },
    {
      title: "Programa de Desarrollo Full Stack",
      place: "Coderhouse",
      period: "Oct. 2023 – Abr. 2024",
    },
    {
      title: "Programa de Desarrollo Frontend – React",
      place: "Coderhouse",
      period: "Ene. – Jul. 2023",
    },
  ],
  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "B2 certificado" },
  ],
  suggestedQuestions: [
    "¿Qué hizo en NFTYDoor?",
    "Contame sobre MediTurno",
    "¿Qué experiencia tiene con AWS?",
    "¿Cómo encara un proyecto nuevo?",
    "¿Dónde estudió Gianluca?",
  ],
  ui: {
    skipToContent: "Saltar al contenido",
    footer: "Hecho con Next.js, TypeScript y Tailwind CSS.",
    header: {
      mainNav: "Navegación principal",
      mobileNav: "Navegación móvil",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      cv: "CV",
      switchLabel: "EN",
      switchDescription: "View this page in English",
    },
    hero: {
      available: "Disponible para nuevos desafíos",
      greeting: "Hola, soy",
      headline: {
        before: "Construyo software que ",
        highlight: "simplifica el día a día",
        after: " de quienes lo usan.",
      },
      intro:
        "Diseño y desarrollo sistemas a medida para empresas, instituciones y profesionales. Primero entiendo cómo trabaja cada cliente; después construyo la herramienta que le ahorra tiempo.",
      askAi: "Preguntale a mi IA",
      downloadCv: "Descargar CV",
      photoAlt: "Foto de Gianluca Sciabarrasi",
      lastRole: "Último rol",
    },
    about: {
      eyebrow: "Sobre mí",
      title: {
        before: "El buen software empieza por ",
        highlight: "escuchar",
        after: ", no por la tecnología.",
      },
    },
    experience: {
      eyebrow: "Experiencia",
      title: "Producto real, usuarios reales, ciclo completo.",
      description:
        "Desarrollo, QA y soporte para una plataforma Fintech de Estados Unidos: desde construir la funcionalidad hasta ver cómo la vive el usuario final.",
      forClient: "para",
      technologies: "Tecnologías utilizadas",
      letter: "Carta de recomendación",
      readLetter: "Leer la carta completa (inglés)",
    },
    projects: {
      eyebrow: "Proyectos freelance",
      title: "Sistemas a medida, de punta a punta.",
      description:
        "Proyectos que llevé adelante en contacto directo con cada cliente: entender el problema, diseñar la solución, desarrollarla y acompañarla en producción.",
      problem: "El problema",
      solution: "La solución",
      impact: "Impacto",
      viewCode: "Ver código",
    },
    stack: {
      eyebrow: "Stack tecnológico",
      title: "Las herramientas con las que construyo.",
      description: "Del frontend a la nube: lo que usé en producción y lo que sigo sumando.",
    },
    education: {
      eyebrow: "Formación",
      title: "Aprendizaje continuo.",
      description: "Formación técnica, bootcamps y cursos que acompañan la experiencia práctica.",
      languages: "Idiomas",
      viewCertificate: "Ver certificado",
      newTab: "(se abre en una pestaña nueva)",
    },
    assistant: {
      eyebrow: "Asistente IA",
      title: { before: "¿Preferís preguntar? ", highlight: "Hablá con mi IA.", after: "" },
      description:
        "Configuré un asistente con mi CV, mis proyectos y mi forma de trabajar. Preguntale lo que quieras: experiencia, tecnologías, disponibilidad o cómo encaro un proyecto.",
      features: [
        "Responde en español; en la versión en inglés del sitio, en inglés.",
        "Solo usa información real de mi trayectoria.",
        "También está disponible desde el botón flotante.",
      ],
    },
    contact: {
      eyebrow: "Contacto",
      title: "¿Tenés un proceso que se puede simplificar? Hablemos.",
      description:
        "Busco sumarme a un equipo donde pueda seguir construyendo software que resuelva problemas reales. También estoy abierto a proyectos a medida.",
      emailMe: "Escribime",
      copyEmail: "Copiar email",
      copied: "¡Copiado!",
      resume: "Currículum",
      resumeDetail: "Descargar PDF",
    },
    chat: {
      name: "Asistente de Gianluca",
      status: "En línea · responde con IA",
      dialogLabel: "Asistente IA",
      open: "Abrir asistente IA",
      close: "Cerrar asistente",
      launcher: "Preguntale a mi IA",
      greeting:
        "¡Hola! Soy el asistente de Gianluca. Preguntame sobre su experiencia, sus proyectos, su stack o cómo trabaja.",
      typing: "El asistente está escribiendo",
      placeholder: "Escribí tu pregunta…",
      inputLabel: "Mensaje para el asistente",
      reset: "Reiniciar conversación",
      send: "Enviar mensaje",
      disclaimer:
        "Respuestas generadas con IA a partir de mi CV y trayectoria. Pueden contener errores.",
      errors: {
        generic:
          "Ups, no pude responder en este momento. Probá de nuevo en unos segundos o escribile directo a sciabarrasi.gianluca@gmail.com.",
        too_fast: "Vas muy rápido para mí. Esperá un minuto y volvé a preguntarme.",
        daily_limit:
          "Llegaste al límite de preguntas por hoy. Para seguir la charla, escribile directo a Gianluca: sciabarrasi.gianluca@gmail.com.",
        quota:
          "Recibí muchas consultas y por ahora no puedo responder más. Probá más tarde o escribile directo a Gianluca: sciabarrasi.gianluca@gmail.com.",
      },
    },
  },
}
