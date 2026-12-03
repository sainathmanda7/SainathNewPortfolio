"use client"

import { Search } from "lucide-react"
import { useEffect, useState } from "react"

export function PaletteTrigger() {
  const [shortcut, setShortcut] = useState("⌘K")

  useEffect(() => {
    const platform = navigator.platform || navigator.userAgent
    if (!/Mac|iPhone|iPad|iPod/i.test(platform)) setShortcut("Ctrl K")
  }, [])

  return (
    <>
      <button
        type="button"
        aria-label="Open command menu"
        aria-keyshortcuts="Meta+K Control+K"
        onClick={() => window.dispatchEvent(new Event("palette:toggle"))}
        className="inline-flex h-7 min-w-[3.25rem] items-center justify-center gap-1.5 rounded-md border border-line bg-surface px-2 font-mono text-[11px] font-medium text-fg-2 t-ui hover:border-line-hover"
      >
        <Search size={12} strokeWidth={1.5} aria-hidden />
        <span className="hidden sm:inline">{shortcut}</span>
      </button>
      <noscript>
        <style>{"[aria-label='Open command menu']{display:none}"}</style>
      </noscript>
    </>
  )
}
