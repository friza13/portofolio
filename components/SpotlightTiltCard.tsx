"use client"

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion"
import type { MouseEvent, ReactNode } from "react"

interface SpotlightTiltCardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
}

const springConfig = { stiffness: 260, damping: 24, mass: 0.6 }

export default function SpotlightTiltCard({
  children,
  className = "",
  onClick,
}: SpotlightTiltCardProps) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const spotlightOpacity = useMotionValue(0)

  const rotateX = useSpring(rawRotateX, springConfig)
  const rotateY = useSpring(rawRotateY, springConfig)
  const smoothOpacity = useSpring(spotlightOpacity, { stiffness: 220, damping: 26 })

  const spotlightBg = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, rgba(129, 140, 248, 0.16), transparent 75%)`

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const px = x / rect.width - 0.5
    const py = y / rect.height - 0.5

    mouseX.set(x)
    mouseY.set(y)
    rawRotateX.set(-py * 10) // ±5 deg
    rawRotateY.set(px * 10) // ±5 deg
    spotlightOpacity.set(1)
  }

  const handleMouseLeave = () => {
    rawRotateX.set(0)
    rawRotateY.set(0)
    spotlightOpacity.set(0)
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      className={`relative will-change-transform ${className}`}
    >
      <motion.div
        aria-hidden="true"
        style={{
          background: spotlightBg,
          opacity: smoothOpacity,
        }}
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
      />
      {children}
    </motion.div>
  )
}
