"use client"

import { Command } from "cmdk"
import { Search } from "lucide-react"
import { copyEmail } from "@/components/copy-email"
import { coreProjects, flagshipProjects, notes, site, upstream } from "@/lib/content"
import { dispatchToast } from "@/lib/toast"

const navigation = [["Work", "work"], ["Experience", "experience"], ["Stack", "stack"]] as const
const projectSearch: Record<string, string> = {
  "schema-healer": "sql llm ast pydantic-ai postgresql",
  "tripgraph-engine": "fastapi or-tools cp-sat itinerary optimization",
  "heal-cli": "go pty gopls mcts linux userns",
  mockfy: "react go websockets gemini live voice interview",
  pebble: "fintech rabbitmq ledger go",
  opsinux: "terraform localstack drift sigkill devops",
  "rubiks-solver": "c++ wasm bfs dfs dsa cube",
  "linux-epoll": "kernel deadlock lkml lock",
  opentelemetry: "otel cncf allocations",
  meshery: "cncf mui z-index",
  hpx: "c++ cmake parallel",
}

export function CommandPalette({ onClose }: { onClose: () => void }) {
  const hasWriting = notes.some((note) => note.published) || process.env.NODE_ENV !== "production"
  const projects = [
    ...flagshipProjects.map((p) => ({ id: p.id, name: p.name })),
    ...coreProjects.map((p) => ({ id: p.id, name: p.name })),
    { id: "open-source", name: "Open Source Contributions (OTel Go, Meshery, HPX)" },
    ...upstream.filter((u) => u.id === "linux-epoll").map((p) => ({ id: p.id, name: p.name })),
  ]

  function navigate(id: string) {
    location.hash = id
    onClose()
  }

  return (
    <Command.Dialog open onOpenChange={(isOpen) => !isOpen && onClose()} label="Command menu" loop className="fixed inset-x-0 top-[15dvh] z-50 mx-auto w-[calc(100%-2.5rem)] max-w-[560px] overflow-hidden rounded-lg border border-line-hover bg-surface">
        <label className="flex h-12 items-center border-b border-line px-4">
          <Search size={14} strokeWidth={1.5} aria-hidden className="mr-3 shrink-0 text-fg-3" />
          <Command.Input aria-label="Search commands" placeholder="Type a command or search…" className="h-full w-full bg-transparent text-[15px] text-fg outline-none placeholder:text-fg-3" />
        </label>
        <Command.List className="max-h-[min(60dvh,360px)] overflow-y-auto p-2">
          <Command.Empty className="px-3 py-6 text-center font-mono text-xs text-fg-3">No results.</Command.Empty>
          <Command.Group heading="Navigate">
            {[...navigation, ...(hasWriting ? [["Writing", "writing"] as const] : [])].map(([name, id]) => (
              <Command.Item key={id} value={name} onSelect={() => navigate(id)}>
                {name}<span className="font-mono text-xs text-fg-3">↵</span>
              </Command.Item>
            ))}
          </Command.Group>
          <Command.Group heading="Projects">
            {projects.map((project) => (
              <Command.Item key={project.id} value={`${project.name} ${projectSearch[project.id] ?? ""}`} onSelect={() => navigate(project.id)}>
                {project.name}<span className="font-mono text-xs text-fg-3">↵</span>
              </Command.Item>
            ))}
          </Command.Group>
          <Command.Group heading="Links">
            <Command.Item value="Copy email contact mail" onSelect={async () => { if (await copyEmail()) dispatchToast("Email copied to clipboard"); onClose() }}>
              Copy email<span className="font-mono text-xs text-fg-3">↵</span>
            </Command.Item>
            <Command.Item value="Compose email contact" onSelect={() => { location.href = `mailto:${site.email}`; onClose() }}>
              Compose email<span className="font-mono text-xs text-fg-3">↵</span>
            </Command.Item>
            {[["GitHub", site.github], ["LinkedIn", site.linkedin], ["Codeforces", site.codeforces], ["Résumé", site.resume]].map(([name, url]) => (
              <Command.Item key={name} value={`${name} ${name === "Résumé" ? "cv" : ""}`} onSelect={() => { window.open(url, "_blank", "noopener,noreferrer"); onClose() }}>
                {name}<span className="font-mono text-xs text-fg-3">↗</span>
              </Command.Item>
            ))}
          </Command.Group>
        </Command.List>
        <div className="flex h-9 items-center gap-4 border-t border-line px-4 font-mono text-[11px] text-fg-3">↑↓ navigate · ↵ select · esc close</div>
    </Command.Dialog>
  )
}
