"use client"

import { useEffect, useState } from "react"
import Lanyard from "@/components/Lanyard"

export function HeroLanyard() {
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null)

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)")
    const update = () => setIsDesktop(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  if (isDesktop === null) return null

  return (
    <Lanyard
      frontImage="/images/Profile.webp"
      anchor={isDesktop ? "right" : "center"}
      strapLength={isDesktop ? 0.35 : 0.4}
      size={isDesktop ? 0.56 : 0.62}
      breeze={0.85}
      damping={0.35}
    />
  )
}
