"use client"

import { motion } from "framer-motion"
import { ChevronDown, ChevronUp, ExternalLink, Github, Users } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import SectionHeading from "./SectionHeading"
import SpotlightTiltCard from "./SpotlightTiltCard"

const categories = ["Semua", "Backend & Infra", "AI & CLI", "Web & Desktop"] as const
type Category = (typeof categories)[number]

const projectsData = [
  {
    id: 1,
    category: "Backend & Infra" as const,
    title: "EGCloud (CaaS Platform)",
    description:
      "Backend control-plane & orchestrator platform Container-as-a-Service (PaaS) multi-tenant yang memungkinkan deploy aplikasi dan managed database 1-klik via Dokploy API, lengkap dengan subdomain HTTPS otomatis (Cloudflare + Traefik), backup SeaweedFS S3, billing PAYG, dan MCP server untuk integrasi AI.",
    image: "/img/egcloud.png",
    technologies: [
      "NestJS 11",
      "Prisma 7",
      "PostgreSQL",
      "Redis & BullMQ",
      "Dokploy",
      "Cloudflare & Traefik",
      "SeaweedFS",
      "MCP",
    ],
    contributors: 1,
    githubUrl: "",
    demoUrl: "https://egcloud.id",
    contributorsPhoto: ["/img/friza.jpg"],
  },
  {
    id: 2,
    category: "Web & Desktop" as const,
    title: "Litera — EPUB Novel Reader",
    description:
      "Platform pembaca novel EPUB berbasis Next.js 16 dan MySQL/MariaDB (Drizzle ORM) dengan autentikasi JWT httpOnly cookie, manajemen admin EPUB, image caching di disk, serta sinkronisasi progres baca lintas perangkat.",
    image: "/img/litera.png",
    technologies: ["Next.js 16", "React 19", "TypeScript", "Drizzle ORM", "MySQL"],
    contributors: 1,
    githubUrl: "",
    demoUrl: "https://litera.prizftm.my.id",
    contributorsPhoto: ["/img/friza.jpg"],
  },
  {
    id: 3,
    category: "Backend & Infra" as const,
    title: "ZK Drive (Arciva)",
    description:
      "Zero-Knowledge Cloud Storage dengan enkripsi hibrid sisi klien menggunakan Go WebAssembly (crypto.wasm) di Web Worker (Argon2id, HKDF-SHA-256, X25519, ChaCha20-Poly1305), Go Fiber REST API, PostgreSQL, dan MinIO S3.",
    image: "/img/zk-cloud.png",
    technologies: ["Go Fiber", "WebAssembly", "ChaCha20-Poly1305", "X25519", "PostgreSQL", "MinIO S3"],
    contributors: 2,
    githubUrl: "https://github.com/friza13/zk-cloud-storage",
    demoUrl: "",
    contributorsPhoto: ["/img/friza.jpg", "/img/zikri.jpg"],
  },
  {
    id: 4,
    category: "Backend & Infra" as const,
    title: "BE Armada Distribution System",
    description:
      "Layanan Backend API & Realtime WebSocket Gateway untuk sistem manajemen distribusi barang (Armada) berarsitektur polyrepo, melayani aplikasi web admin serta aplikasi mobile owner dan driver.",
    image: "/img/armada-be.png",
    technologies: ["Backend API", "WebSocket", "PostgreSQL", "PostGIS", "Redis", "Docker"],
    contributors: 1,
    githubUrl: "https://github.com/friza13/be-distribution-system-armada",
    demoUrl: "",
    contributorsPhoto: ["/img/friza.jpg"],
  },
  {
    id: 5,
    category: "AI & CLI" as const,
    title: "Novel Translator CLI",
    description:
      "Pipeline translasi Web Novel & Light Novel multibahasa berbasis Python CLI & TUI interaktif dengan database SQLite terpusat, kaskade 3-Tier LLM Fallback + Circuit Breaker, glosarium otomatis, dan perakitan EPUB/TXT.",
    image: "/img/tl-cli-tui.png",
    technologies: ["Python", "CLI / TUI", "SQLite", "LLM Fallback", "EPUB"],
    contributors: 1,
    githubUrl: "https://github.com/friza13/novel-translator-cli",
    demoUrl: "",
    contributorsPhoto: ["/img/friza.jpg"],
  },
  {
    id: 6,
    category: "Backend & Infra" as const,
    title: "Anjem Backend API",
    description:
      "Backend API layanan antar-jemput berbasis Go dengan PostgreSQL dan Redis, dilengkapi autentikasi JWT berbasis peran, pengelolaan order & tarif, migrasi SQL terstruktur, dan deployment Docker.",
    image: "/img/anjem-be.png",
    technologies: ["Go", "PostgreSQL", "Redis", "JWT", "Docker"],
    contributors: 2,
    githubUrl: "",
    demoUrl: "",
    contributorsPhoto: ["/img/friza.jpg", "/img/zikri.jpg"],
  },
  {
    id: 7,
    category: "AI & CLI" as const,
    title: "EDUBOT",
    description:
      "Aplikasi desktop AI untuk Linux yang membantu pengguna memahami kode, membuat skrip, dan memberikan bantuan terminal dengan teknologi ChatGPT, Gemini, dan DeepSeek.",
    image: "/img/edubot_icon.png",
    technologies: ["Python", "PyQt5", "ChatGPT API", "Gemini API", "DeepSeek API"],
    contributors: 1,
    githubUrl: "https://github.com/friza13/edubot.git",
    demoUrl: "https://demo.com",
    contributorsPhoto: ["/img/friza.jpg"],
  },
  {
    id: 8,
    category: "Backend & Infra" as const,
    title: "Monitoring Server",
    description:
      "Aplikasi monitoring server berbasis Node.js yang menampilkan informasi status sistem secara real-time melalui dashboard web yang interaktif.",
    image: "/img/server.png",
    technologies: ["Node.js", "Express", "Socket.io", "EJS", "Bootstrap"],
    contributors: 2,
    githubUrl: "https://github.com/friza13/monitoring-server.git",
    demoUrl: "https://monitoring.fs-server.icu/",
    contributorsPhoto: ["/img/friza.jpg", "/img/zikri.jpg"],
  },
  {
    id: 9,
    category: "Backend & Infra" as const,
    title: "Suga Server",
    description:
      "Server pribadi yang menyediakan berbagai layanan seperti web server, file sharing, dan aplikasi web dengan teknologi Docker, Nginx, Samba, Node.js, React, MySQL, dan PHP.",
    image: "/img/suga_server.png",
    technologies: ["Linux", "Docker", "Nginx", "Samba", "Node.js", "React", "MySQL", "PHP"],
    contributors: 2,
    githubUrl: "https://github.com",
    demoUrl: "https://demo.com",
    contributorsPhoto: ["/img/friza.jpg", "/img/zikri.jpg"],
  },
  {
    id: 10,
    category: "AI & CLI" as const,
    title: "Mishell EDU",
    description:
      "Custom shell untuk Linux yang ditulis dalam C. Dilengkapi integrasi Google Gemini AI untuk menerjemahkan bahasa manusia menjadi perintah terminal, serta fitur monitoring sistem dan utilitas jaringan.",
    image: "/img/mishell-edu.png",
    technologies: ["C", "Linux", "Gemini API", "Terminal", "Monitoring"],
    contributors: 2,
    githubUrl: "https://github.com/friza13/MISHELL-EDU.git",
    demoUrl: "https://demo.com",
    contributorsPhoto: ["/img/friza.jpg", "/img/zikri.jpg"],
  },
  {
    id: 11,
    category: "Web & Desktop" as const,
    title: "System Zakat",
    description:
      "Aplikasi manajemen zakat berbasis Laravel yang memudahkan pencatatan, penghitungan, dan distribusi zakat secara digital, lengkap dengan fitur laporan dan konversi zakat uang ke beras sesuai standar.",
    image: "/img/zakat.png",
    technologies: ["Laravel", "PHP", "MySQL", "Bootstrap", "Vue.js"],
    contributors: 3,
    githubUrl: "https://github.com/friza13/zakat_laravel.git",
    demoUrl: "https://zakat.fs-server.icu/",
    contributorsPhoto: ["/img/friza.jpg", "/img/zikri.jpg", "/img/dea.jpg"],
  },
  {
    id: 12,
    category: "Web & Desktop" as const,
    title: "EduWord",
    description:
      "Aplikasi pengolah kata mirip Microsoft Word untuk Linux, dibuat dengan C++ dan Qt, mendukung pemformatan teks, pengelolaan dokumen, dan pencetakan.",
    image: "/img/eduword.png",
    technologies: ["C++", "Qt", "Linux", "GUI"],
    contributors: 1,
    githubUrl: "https://github.com/friza13/eduword.git",
    demoUrl: "https://demo.com",
    contributorsPhoto: ["/img/friza.jpg"],
  },
]

// Placeholder URLs that shouldn't render as real links
const isRealUrl = (url: string) =>
  Boolean(url) && !/^https?:\/\/(www\.)?(demo\.com|github\.com)\/?$/.test(url)

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("Semua")
  const [showAll, setShowAll] = useState(false)

  const filteredProjects =
    activeCategory === "Semua"
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory)

  const visibleProjects =
    activeCategory === "Semua" && !showAll ? filteredProjects.slice(0, 6) : filteredProjects

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="container mx-auto max-w-6xl px-6">
        <SectionHeading
          kicker="projects"
          title="Proyek Unggulan"
          description="Pilihan proyek yang menunjukkan keahlian lintas teknologi — dari infrastruktur Linux & jaringan hingga aplikasi desktop dan web."
        />

        {/* Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => {
            const isActive = activeCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
                  isActive ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 shadow-md shadow-indigo-500/25"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project) => {
            const hasRepo = isRealUrl(project.githubUrl)
            const hasDemo = isRealUrl(project.demoUrl)

            return (
              <SpotlightTiltCard key={project.id} className="h-full rounded-2xl">
                <motion.article
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35 }}
                  className="border-glow group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border surface"
                >
                {/* Image */}
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-md border border-border bg-background/70 px-2 py-1 font-mono text-xs text-primary backdrop-blur">
                    {String(project.id).padStart(2, "0")}
                  </span>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold tracking-tight">{project.title}</h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  {/* Tech */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-secondary/50 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2">
                        {project.contributorsPhoto.map((photo, idx) => (
                          <div
                            key={idx}
                            className="relative h-7 w-7 overflow-hidden rounded-full border-2 border-card"
                          >
                            <Image src={photo} alt="Contributor" fill sizes="28px" className="object-cover" />
                          </div>
                        ))}
                      </div>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Users className="h-3.5 w-3.5" />
                        {project.contributors}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      {hasRepo && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Repositori GitHub"
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:text-foreground hover:border-foreground/30"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                      {hasDemo && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Live demo"
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r from-indigo-500 to-violet-500 text-white transition-transform hover:scale-105"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
              </SpotlightTiltCard>
            )
          })}
        </div>

        {activeCategory === "Semua" && projectsData.length > 6 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-border surface px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              {showAll ? (
                <>
                  Tampilkan Lebih Sedikit
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  {`Lihat Semua Proyek (${projectsData.length})`}
                  <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default Projects
