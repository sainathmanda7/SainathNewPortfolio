"use client"

import dynamic from "next/dynamic"
import { useCallback, useEffect, useRef, useState } from "react"

const CommandPalette = dynamic(() => import("./command-palette").then((module) => module.CommandPalette), { ssr: false })

export function PaletteLoader() {
  const [open, setOpen] = useState(false)
  const returnFocus = useRef<HTMLElement | null>(null)

  const toggle = useCallback(() => {
    setOpen((isOpen) => {
      if (!isOpen) returnFocus.current = document.activeElement as HTMLElement
      return !isOpen
    })
  }, [])

  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (!open) {
      returnFocus.current?.focus()
      returnFocus.current = null
    }
  }, [open])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        toggle()
      }
    }
    window.addEventListener("palette:toggle", toggle)
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("palette:toggle", toggle)
      window.removeEventListener("keydown", onKey)
    }
  }, [toggle])

  return open ? <CommandPalette onClose={close} /> : null
}
