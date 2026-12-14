/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Las páginas viejas ahora son secciones de la home.
  redirects() {
    return [
      // El inglés pasó a ser el idioma por defecto: los links viejos a /en siguen andando.
      { source: "/en", destination: "/", permanent: false },
      { source: "/skills", destination: "/#stack", permanent: false },
      { source: "/freelance", destination: "/#proyectos", permanent: false },
      { source: "/asistente", destination: "/#asistente", permanent: false },
    ]
  },
}

export default nextConfig
