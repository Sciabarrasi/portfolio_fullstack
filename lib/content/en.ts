import { links, stacks } from "./shared"
import type { Content } from "./types"

export const en: Content = {
  locale: "en",
  meta: {
    title: "Gianluca Sciabarrasi — Full Stack Software Engineer",
    description:
      "Portfolio of Gianluca Sciabarrasi, a Full Stack Software Engineer based in Santa Fe, Argentina. Custom systems built with React, Next.js, TypeScript, Node.js and AWS. Ask his AI assistant.",
    ogDescription: "I build software that makes everyday work easier for the people who use it.",
    ogLocale: "en_US",
  },
  role: "Full Stack Software Engineer",
  navItems: [
    { id: "sobre-mi", label: "About" },
    { id: "experiencia", label: "Experience" },
    { id: "proyectos", label: "Projects" },
    { id: "stack", label: "Stack" },
    { id: "formacion", label: "Education" },
    { id: "asistente", label: "AI Assistant" },
    { id: "contacto", label: "Contact" },
  ],
  impactStats: [
    { value: "750+", label: "users reached across all my projects" },
    { value: "~300", label: "appointments per month managed with MediTurno" },
    { value: "~200", label: "active participants in the World Cup prediction game" },
    { value: "3", label: "freelance projects in production" },
  ],
  about: {
    paragraphs: [
      "What I enjoy most about my work is finding manual, repetitive or disorganized tasks and turning them into simple, automated processes.",
      "I believe good software doesn't start with technology. It starts with listening to the people who will use it: understanding their routine, where they lose time and what they need to work better. With that in mind, I want every system I build to have a concrete impact, whether that means saving hours of admin work, organizing information or opening up new ways to reach customers and communities.",
    ],
    principles: [
      {
        title: "Listen first",
        text: "I work directly with the people who will use the system. Frequent demos and early feedback guide every decision.",
      },
      {
        title: "Automate repetitive work",
        text: "I look for where time is being lost — spreadsheets, manual records, disorganized processes — and turn it into a simple workflow.",
      },
      {
        title: "Full product cycle",
        text: "Development, QA, deployment and support. Understanding how end users experience a feature helps me build it better.",
      },
    ],
  },
  experiences: [
    {
      role: "Software Engineer · Full Stack Development",
      company: "Crombie",
      client: "NFTYDoor",
      clientDescription:
        "A Fintech / LendTech company in the US real estate market that offers mortgage loans to homeowners.",
      period: "Sep 2025 – Jul 2026",
      modality: "Staff augmentation",
      bullets: [
        "Developed and maintained new features, fixes and refactors across the frontend and serverless backend, using React, Next.js, TypeScript, JavaScript and MongoDB.",
        "Implemented and maintained AWS Cognito, Lambda, S3 and CloudWatch services for authentication, serverless processing, storage and production monitoring.",
        "Built user interfaces based on the UX/UI team's Figma designs and specifications.",
        "Worked in a Scrum environment with sprints, daily stand-ups and client demos to present our progress.",
        "Performed manual QA before each release, identifying and reporting issues before they reached production.",
        "Acted as a Service Desk point of contact, analyzing and resolving incidents reported by end users.",
      ],
      stack: stacks.nftydoor,
    },
  ],
  recommendation: {
    date: "July 30, 2026",
    summary: "Issued by Crombie's Human Resources Department at the end of the project.",
  },
  projects: [
    {
      slug: "prode-mundial",
      name: "2026 World Cup Prediction Game",
      client: "Club Atlético Belgrano de Coronda (sports club)",
      category: "Community · Fundraising",
      period: "Jun – Jul 2026",
      problem:
        "The club needed an engaging way to raise funds and keep its community active during the World Cup.",
      solution:
        "A prediction platform linked to the club's raffle sales. It records predictions for every match and automatically calculates a leaderboard, with prizes for the top three.",
      impact: { value: "~200", label: "active participants" },
      highlights: [
        "Predictions for every World Cup match",
        "Automatically calculated leaderboard",
        "Integrated with the club's raffle sales",
      ],
      stack: stacks.prode,
    },
    {
      slug: "mediturno",
      name: "MediTurno",
      client: "Private medical practice · Santa Fe, Argentina",
      category: "Healthcare",
      period: "Apr 2022 – Dec 2025",
      problem:
        "Doctors had to write down the details of every patient who came in for an appointment by hand.",
      solution:
        "Built together with the doctors at the practice: patients request an appointment with the doctor of their choice and enter all their information. The doctor only has to accept the request.",
      impact: { value: "~300", label: "appointment requests per month" },
      highlights: [
        "No more manual patient registration",
        "Patients choose their own doctor",
        "Doctors simply accept each request",
      ],
      stack: stacks.mediturno,
    },
    {
      slug: "chiozzi",
      name: "Corporate website + custom CMS",
      client: "Industria Gráfica Eduardo Chiozzi S.A. (printing company)",
      category: "Corporate · Marketing",
      period: "Feb 2024 – Jun 2025",
      problem:
        "The company needed to renew and strengthen its image, and its Marketing team needed to publish content without relying on third parties.",
      solution:
        "I designed the UI/UX and architecture of a five-route corporate website from scratch, including a blog and a custom CMS dashboard. I worked side by side with the Marketing team, with weekly demos.",
      impact: { value: "~250", label: "visitors per month" },
      highlights: [
        "Custom CMS dashboard, no external CMS",
        "Backend built with Next.js API Routes",
        "Deployed on a DonWeb VPS with PM2 and Nginx",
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
      category: "Databases",
      skills: ["MongoDB", "PostgreSQL", "MySQL"],
    },
    {
      category: "Cloud & DevOps",
      skills: ["AWS Cognito", "AWS Lambda", "AWS S3", "AWS CloudWatch", "Docker", "GCP", "Nginx", "PM2", "VPS"],
    },
    {
      category: "Testing & tools",
      skills: ["Jest", "Manual QA", "Git", "GitHub", "Bitbucket", "Jira", "Figma", "Trello"],
    },
    {
      category: "Methodologies",
      skills: ["Scrum", "Agile"],
    },
  ],
  education: [
    {
      title: "Technical Degree in Software Development",
      place: "ICOP",
      period: "2026 – Present",
      note: "Expected graduation: 2029",
      current: true,
    },
    {
      title: "Java: From Zero to Expert (155+ hours)",
      place: "Udemy",
      period: "Jul – Sep 2026",
      certificate: links.javaCertificate,
    },
    {
      title: "Serverless with AWS and the Serverless Framework",
      place: "Udemy",
      period: "Sep 2025",
      certificate: links.serverlessCertificate,
    },
    {
      title: "Crombie Code Academy — NestJS & AWS",
      place: "Crombie",
      period: "Oct 2024 – Apr 2025",
      note: "Bootcamp covering backend development, AWS, Git, teamwork and agile methodologies.",
    },
    {
      title: "Full Stack Development Program",
      place: "Coderhouse",
      period: "Oct 2023 – Apr 2024",
    },
    {
      title: "Frontend Development Program – React",
      place: "Coderhouse",
      period: "Jan – Jul 2023",
    },
  ],
  languages: [
    { name: "Spanish", level: "Native" },
    { name: "English", level: "B2 certified" },
  ],
  suggestedQuestions: [
    "What did he do at NFTYDoor?",
    "Tell me about MediTurno",
    "What experience does he have with AWS?",
    "How does he approach a new project?",
    "Where did Gianluca study?",
  ],
  ui: {
    skipToContent: "Skip to content",
    footer: "Built with Next.js, TypeScript and Tailwind CSS.",
    header: {
      mainNav: "Main navigation",
      mobileNav: "Mobile navigation",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      cv: "CV",
      switchLabel: "ES",
      switchDescription: "Ver esta página en español",
    },
    hero: {
      available: "Open to new opportunities",
      greeting: "Hi, I'm",
      headline: {
        before: "I build software that ",
        highlight: "makes everyday work easier",
        after: " for the people who use it.",
      },
      intro:
        "I design and develop custom systems for companies, institutions and professionals. First I learn how each client works; then I build the tool that saves them time.",
      askAi: "Ask my AI",
      downloadCv: "Download CV (Spanish)",
      photoAlt: "Photo of Gianluca Sciabarrasi",
      lastRole: "Latest role",
    },
    about: {
      eyebrow: "About me",
      title: {
        before: "Good software starts with ",
        highlight: "listening",
        after: ", not with technology.",
      },
    },
    experience: {
      eyebrow: "Experience",
      title: "Real product, real users, full cycle.",
      description:
        "Development, QA and support for a US Fintech platform: from building a feature to seeing how end users experience it.",
      forClient: "for",
      technologies: "Technologies used",
      letter: "Recommendation letter",
      readLetter: "Read the full letter",
    },
    projects: {
      eyebrow: "Freelance projects",
      title: "Custom systems, end to end.",
      description:
        "Projects I led in direct contact with each client: understanding the problem, designing the solution, building it and supporting it in production.",
      problem: "The problem",
      solution: "The solution",
      impact: "Impact",
      viewCode: "View code",
    },
    stack: {
      eyebrow: "Tech stack",
      title: "The tools I build with.",
      description: "From the frontend to the cloud: what I have used in production and what I keep adding.",
    },
    education: {
      eyebrow: "Education",
      title: "Always learning.",
      description: "Technical studies, bootcamps and courses that complement my hands-on experience.",
      languages: "Languages",
      viewCertificate: "View certificate",
      newTab: "(opens in a new tab)",
    },
    assistant: {
      eyebrow: "AI Assistant",
      title: { before: "Prefer to ask? ", highlight: "Talk to my AI.", after: "" },
      description:
        "I set up an assistant with my CV, my projects and the way I work. Ask it anything: experience, technologies, availability or how I approach a project.",
      features: [
        "Answers in English, or in Spanish on the Spanish version of the site.",
        "Only uses real information about my background.",
        "Also available from the floating button.",
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Have a process that could be simpler? Let's talk.",
      description:
        "I'm looking to join a team where I can keep building software that solves real problems. I'm also open to custom projects.",
      emailMe: "Email me",
      copyEmail: "Copy email address",
      copied: "Copied!",
      resume: "CV",
      resumeDetail: "Download PDF (Spanish)",
    },
    chat: {
      name: "Gianluca's assistant",
      status: "Online · AI-powered answers",
      dialogLabel: "AI assistant",
      open: "Open AI assistant",
      close: "Close assistant",
      launcher: "Ask my AI",
      greeting:
        "Hi! I'm Gianluca's assistant. Ask me about his experience, his projects, his tech stack or how he works.",
      typing: "The assistant is typing",
      placeholder: "Type your question…",
      inputLabel: "Message to the assistant",
      reset: "Restart conversation",
      send: "Send message",
      disclaimer: "AI-generated answers based on my CV and background. They may contain mistakes.",
      errors: {
        generic:
          "Sorry, I couldn't answer right now. Please try again in a few seconds or email Gianluca directly at sciabarrasi.gianluca@gmail.com.",
        too_fast: "That's a bit fast for me. Please wait a minute and ask me again.",
        daily_limit:
          "You've reached today's question limit. To keep the conversation going, email Gianluca directly at sciabarrasi.gianluca@gmail.com.",
        quota:
          "I've received a lot of questions and can't answer more for now. Please try again later or email Gianluca directly at sciabarrasi.gianluca@gmail.com.",
      },
    },
  },
}
