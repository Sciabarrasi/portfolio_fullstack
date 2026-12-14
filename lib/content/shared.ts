/** Datos que no cambian según el idioma. */
export const profile = {
  firstName: "Gianluca",
  lastName: "Sciabarrasi",
  location: "Santa Fe, Argentina",
  photo: "/profile.jpg",
  initials: "GS",
  email: "sciabarrasi.gianluca@gmail.com",
  github: "https://github.com/Sciabarrasi",
  linkedin: "https://www.linkedin.com/in/gianluca-sciabarrasi",
  cv: "/cv/CV-Gianluca-Sciabarrasi.pdf",
} as const

export const stacks = {
  nftydoor: [
    "React",
    "Next.js",
    "TypeScript",
    "MongoDB",
    "AWS Lambda",
    "AWS Cognito",
    "AWS S3",
    "CloudWatch",
    "Figma",
    "Scrum",
  ],
  prode: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
  mediturno: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
  chiozzi: ["Next.js", "TypeScript", "Tailwind CSS", "API Routes", "Nginx", "PM2", "VPS"],
} as const

export const links = {
  chiozziRepo: "https://github.com/Sciabarrasi/MPA_chiozzi",
  javaCertificate: "https://www.udemy.com/certificate/UC-5f857181-e088-4633-83c0-5228f6334301/",
  serverlessCertificate: "https://www.udemy.com/certificate/UC-f4898691-71e5-4358-ad73-658efb9d5d64/",
} as const

/** La carta original está en inglés, así que se muestra igual en los dos idiomas. */
export const letter = {
  author: "Santiago Don",
  authorRole: "Chief People Officer (CPO)",
  company: "Crombie",
  highlight:
    "His work was solid, efficient, and results-oriented, and he consistently stood out for his collaborative attitude, professionalism, and excellent technical expertise.",
  fullText: [
    "Through this letter, the Human Resources Department of Crombie is pleased to recommend Mr. Gianluca Sciabarrasi, who worked as a Software Developer in our organization from September 22, 2025, to July 20, 2026, as part of a team assigned to a project for an international client based in the United States.",
    "During his time at Crombie, Gianluca consistently demonstrated outstanding professional performance, carrying out his responsibilities with dedication, accountability, and commitment. His work was solid, efficient, and results-oriented, and he consistently stood out for his collaborative attitude, professionalism, and excellent technical expertise.",
    "His employment ended solely due to the completion of the project to which he had been assigned and was in no way related to his performance or professional conduct.",
    "At Crombie, we sincerely value the time we had the opportunity to work with Gianluca and are confident that he will be a valuable asset to any organization he joins in the future.",
  ],
} as const
