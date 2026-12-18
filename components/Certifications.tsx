"use client"

import { AnimatePresence, motion } from "framer-motion"
import {
  Award,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  LayoutGrid,
  X,
} from "lucide-react"
import Image from "next/image"
import { useEffect, useState } from "react"
import SectionHeading from "./SectionHeading"
import SpotlightTiltCard from "./SpotlightTiltCard"

const certificationsData = [
  {
    id: 1,
    name: "Siswa Tersertifikasi Gemini (Universitas)",
    issuer: "Google for Education",
    issueDate: "September 2026",
    expiryDate: "2029",
    logo: "/img/gemini_cert.png",
    credentialUrl: "/certs/sertifikat-gemini-student.pdf",
  },
  {
    id: 2,
    name: "Sertifikat Magang — PT. Exempli Gratia Indonesia",
    issuer: "PT. Exempli Gratia Indonesia (EGDev)",
    issueDate: "Juli 2026",
    expiryDate: "Selamanya",
    logo: "/img/magang_egdev.png",
    credentialUrl: "/certs/sertifikat-magang-egdev.pdf",
  },
  {
    id: 3,
    name: "MikroTik Certified Network Associate (MTCNA)",
    issuer: "MikroTik",
    issueDate: "Maret 2025",
    expiryDate: "2028",
    logo: "/img/mtcna.png",
    credentialUrl: "https://mikrotik.com/training/certificates/c464994c30231180b9ce",
  },
  {
    id: 4,
    name: "Red Hat System Administration I (RH124)",
    issuer: "Red Hat",
    issueDate: "Januari 2025",
    expiryDate: "2028",
    logo: "/img/redhat_rha.png",
    credentialUrl: "https://drive.google.com/file/d/1GXVB2uL866yeVdwtnxinbx64o6P4xK8c/view?usp=sharing",
  },
  {
    id: 5,
    name: "Web Programming — Pelatihan IT Bootcamp",
    issuer: "Pelatihan IT Bootcamp",
    issueDate: "Juni 2024",
    expiryDate: "2027",
    logo: "/img/PELATIHAN IT BOOTCAMP.png",
    credentialUrl: "https://drive.google.com/file/d/1k7oeXzLmFkbnDIWyiRhS6xPWuLwbsF-1/view?usp=sharing",
  },
  {
    id: 6,
    name: "C++ cho người mới bắt đầu",
    issuer: "CodeLearn",
    issueDate: "September 2024",
    expiryDate: "Sekarang",
    logo: "/img/codelearn.png",
    credentialUrl: "https://drive.google.com/file/d/1zOtRKsrrc51tGqLr6HdaH96ENMcUwDkr/view?usp=sharing",
  },
  {
    id: 7,
    name: "Seminar Nasional ICONIC IT 2024",
    issuer: "HMIF UNSIL",
    issueDate: "September 2024",
    expiryDate: "Sekarang",
    logo: "/img/iconic it.png",
    credentialUrl: "https://drive.google.com/file/d/1rWuuhjTgcM2iz4mTag4D_yOJ2yhH7sm3/view?usp=sharing",
  },
  {
    id: 8,
    name: "Augmented Reality",
    issuer: "HMIF UNSIL",
    issueDate: "Mei 2022",
    expiryDate: "2024",
    logo: "/img/AR IT.png",
    credentialUrl: "https://drive.google.com/file/d/13Xk5vd-tRygXvjkM-EEvoZJBXyExamlk/view?usp=sharing",
  },
]

type Certification = (typeof certificationsData)[number]

const encode = (path: string) => path.replace(/ /g, "%20")

const PAGE_SIZE = 2
const totalPages = Math.ceil(certificationsData.length / PAGE_SIZE)

const slideVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 48 : -48 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -48 : 48 }),
}

const Certifications = () => {
  const [viewMode, setViewMode] = useState<"slide" | "grid">("slide")
  const [page, setPage] = useState(0)
  const [direction, setDirection] = useState(1)
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null)

  useEffect(() => {
    if (!selectedCert) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [selectedCert])

  const goToPage = (nextPage: number) => {
    const normalized = (nextPage + totalPages) % totalPages
    setDirection(nextPage > page ? 1 : -1)
    setPage(normalized)
  }

  const visibleCerts =
    viewMode === "grid"
      ? certificationsData
      : certificationsData.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE)

  const renderCard = (cert: Certification) => (
    <SpotlightTiltCard
      key={cert.id}
      onClick={() => setSelectedCert(cert)}
      className="h-full cursor-pointer rounded-2xl"
    >
      <div className="border-glow group flex h-full flex-col rounded-2xl border border-border surface p-5">
        <div className="flex items-start gap-4">
          <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-xl border border-border bg-white">
            <Image
              src={encode(cert.logo)}
              alt={cert.issuer}
              fill
              sizes="56px"
              className="object-contain p-1.5"
            />
          </div>

          <div className="flex-1">
            <h3 className="text-sm font-bold leading-snug">{cert.name}</h3>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-primary">
              <Award className="h-3.5 w-3.5" />
              {cert.issuer}
            </p>
          </div>

          <BadgeCheck className="h-5 w-5 flex-shrink-0 text-emerald-500" />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
          <div className="font-mono text-xs text-muted-foreground">
            <span className="text-primary">issued:</span> {cert.issueDate}
            <span className="mx-1.5 text-border">|</span>
            <span className="text-primary">valid:</span> {cert.expiryDate}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setSelectedCert(cert)
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Eye className="h-3.5 w-3.5" />
              Pratinjau
            </button>
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              Kredensial
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </SpotlightTiltCard>
  )

  return (
    <section id="certifications" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-dots mask-fade-b opacity-40" />

      <div className="container mx-auto max-w-5xl px-6">
        <SectionHeading
          kicker="certifications"
          title="Sertifikasi"
          description="Sertifikasi profesional yang memvalidasi keahlian dan kompetensi di bidang teknologi informasi."
        />

        {/* Controls: Slide vs Grid toggle & Carousel nav */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {viewMode === "slide" && (
              <>
                <button
                  type="button"
                  onClick={() => goToPage(page - 1)}
                  aria-label="Slide sebelumnya"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-border surface text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-1.5 px-2">
                  {Array.from({ length: totalPages }).map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => goToPage(idx)}
                      aria-label={`Halaman ${idx + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === page
                          ? "w-6 bg-primary"
                          : "w-2 bg-border hover:bg-muted-foreground/60"
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => goToPage(page + 1)}
                  aria-label="Slide berikutnya"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-border surface text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setViewMode((m) => (m === "slide" ? "grid" : "slide"))}
            className="inline-flex items-center gap-2 rounded-xl border border-border surface px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            {viewMode === "slide" ? "Lihat Semua Grid" : "Mode Slide"}
          </button>
        </div>

        {viewMode === "slide" ? (
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={page}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="grid grid-cols-1 gap-5 md:grid-cols-2"
            >
              {visibleCerts.map(renderCard)}
            </motion.div>
          </AnimatePresence>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 gap-5 md:grid-cols-2"
          >
            {visibleCerts.map(renderCard)}
          </motion.div>
        )}
      </div>

      {/* Lightbox Modal Preview */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Tutup pratinjau"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-secondary/60 text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative mx-auto mb-5 aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-white">
                <Image
                  src={encode(selectedCert.logo)}
                  alt={selectedCert.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-contain p-4"
                />
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h3 className="text-lg font-bold leading-snug">{selectedCert.name}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-primary">
                    <Award className="h-4 w-4" />
                    {selectedCert.issuer}
                  </p>
                  <p className="mt-2 font-mono text-xs text-muted-foreground">
                    <span className="text-primary">issued:</span> {selectedCert.issueDate}
                    <span className="mx-2 text-border">|</span>
                    <span className="text-primary">valid:</span> {selectedCert.expiryDate}
                  </p>
                </div>

                <a
                  href={selectedCert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-2.5 text-xs font-medium text-white shadow-lg shadow-indigo-500/25 transition-all hover:shadow-indigo-500/40"
                >
                  Buka Kredensial Asli
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Certifications
