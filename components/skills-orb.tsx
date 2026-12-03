"use client"

import { useState } from "react"
import KeycapOrb, { type Keycap } from "@/components/ui/keycap-orb"
import { capabilities } from "@/lib/content"

type SkillEntry = Keycap & { category: string; detail: string }

// 30 iconic skills matching the 30 slots of rings={6} — zero duplicate keys, larger caps & crisp brand logos.
const SKILL_KEYS: SkillEntry[] = [
  { icon: "go", label: "Go", finish: "ink", hotkey: "g", category: "Systems", detail: "Go · Systems & Backend" },
  { icon: "python", label: "Python", finish: "ink", hotkey: "p", category: "Backend", detail: "Python · Backend & AI" },
  { icon: "typescript", label: "TypeScript", finish: "ink", hotkey: "t", category: "Frontend", detail: "TypeScript · Full-Stack" },
  { icon: "cpp", label: "C++", finish: "ink", hotkey: "c", category: "Systems", detail: "C++ · Systems" },
  { icon: "aws", label: "AWS", finish: "ink", hotkey: "a", category: "Infrastructure", detail: "AWS · Cloud Infrastructure" },
  { icon: "postgresql", label: "PostgreSQL", finish: "ink", category: "Data", detail: "PostgreSQL · Database" },
  { icon: "docker", label: "Docker", finish: "ink", hotkey: "d", category: "Infrastructure", detail: "Docker · Containers" },
  { icon: "react", label: "React", finish: "ink", hotkey: "r", category: "Frontend", detail: "React · Web UI" },
  { icon: "linux", label: "Linux", finish: "ink", hotkey: "l", category: "Systems", detail: "Linux · Operating System" },
  { icon: "clang", label: "C", finish: "ink", category: "Systems", detail: "C · Systems Language" },
  { icon: "redis", label: "Redis", finish: "ink", category: "Data", detail: "Redis · In-Memory Store" },
  { icon: "nextjs", label: "Next.js", finish: "ink", hotkey: "n", category: "Frontend", detail: "Next.js · React Framework" },
  { icon: "nodejs", label: "Node.js", finish: "ink", hotkey: "j", category: "Backend", detail: "Node.js · Runtime" },
  { icon: "fastapi", label: "FastAPI", finish: "ink", hotkey: "f", category: "Backend", detail: "FastAPI · Python Framework" },
  { icon: "terraform", label: "Terraform", finish: "ink", category: "Infrastructure", detail: "Terraform · IaC" },
  { icon: "kubernetes", label: "Kubernetes", finish: "ink", hotkey: "k", category: "Infrastructure", detail: "Kubernetes · Orchestration" },
  { icon: "rabbitmq", label: "RabbitMQ", finish: "ink", category: "Backend", detail: "RabbitMQ · Message Broker" },
  { icon: "kafka", label: "Kafka", finish: "ink", category: "Data", detail: "Kafka · Event Streaming" },
  { icon: "prisma", label: "Prisma", finish: "ink", category: "Data", detail: "Prisma · ORM" },
  { icon: "drizzle", label: "Drizzle", finish: "ink", category: "Data", detail: "Drizzle · TypeScript ORM" },
  { icon: "mongodb", label: "MongoDB", finish: "ink", category: "Data", detail: "MongoDB · Document DB" },
  { icon: "django", label: "Django", finish: "ink", category: "Backend", detail: "Django · Python Framework" },
  { icon: "java", label: "Java", finish: "ink", category: "Backend", detail: "Java · Language" },
  { icon: "gcp", label: "GCP", finish: "ink", category: "Infrastructure", detail: "GCP · Cloud Platform" },
  { icon: "expo", label: "Expo", finish: "ink", category: "Frontend", detail: "Expo · Mobile Platform" },
  { icon: "redux", label: "Redux", finish: "ink", category: "Frontend", detail: "Redux · State Library" },
  { icon: "pydantic", label: "Pydantic AI", finish: "ink", category: "Applied AI", detail: "Pydantic AI · AI Framework" },
  { icon: "gemini", label: "Gemini Live", finish: "ink", category: "Applied AI", detail: "Gemini Live · AI Platform" },
  { icon: "claude", label: "Claude Code", finish: "ink", category: "Applied AI", detail: "Claude Code · AI Tooling" },
  { icon: "cursor", label: "Cursor", finish: "ink", category: "Applied AI", detail: "Cursor · AI IDE" },
]

const ORB_KEYS: Keycap[] = SKILL_KEYS.map(({ icon, label, finish, hotkey }) => ({
  icon,
  label,
  finish,
  hotkey,
}))

export function SkillsSectionContent() {
  const [selected, setSelected] = useState<SkillEntry | null>(null)

  const handlePress = (key: Keycap) => {
    const match = SKILL_KEYS.find((item) => item.label === key.label || (key.icon && item.icon === key.icon))
    if (match) setSelected(match)
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:items-center">
      <div>
        <KeycapOrb
          keys={ORB_KEYS}
          rings={6}
          scale={0.82}
          height="520px"
          background="transparent"
          glow="#000000"
          reflection={false}
          speed={0.75}
          palette={{
            ink: { cap: "#15161b", legend: "#ffffff" },
          }}
          onKeyPress={handlePress}
          aria-label="Interactive 3D skills keycap orb. Drag to spin, click a cap, or focus and type to press matching skills."
        />
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-xs text-fg-3">
          <span>Drag to spin · Click or type a key</span>
          <span className="text-fg-2">
            {selected ? selected.detail : `${SKILL_KEYS.length} skills`}
          </span>
        </div>
      </div>

      <div>
        <dl className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
          {capabilities.map((c) => {
            const active = selected?.category === c.label
            return (
              <div
                key={c.label}
                className={`rounded-lg border p-4 t-ui ${
                  active
                    ? "border-line-strong bg-[#111111]"
                    : "border-[#1a1a1a] bg-[#080808]"
                }`}
              >
                <dt className="flex items-center justify-between font-mono text-xs leading-4 font-medium uppercase tracking-[0.06em] text-fg-3">
                  <span className={active ? "text-fg" : undefined}>{c.label}</span>
                  {active && (
                    <span className="size-1.5 rounded-full bg-fg" aria-hidden />
                  )}
                </dt>
                <dd className="mt-2.5 space-y-1.5 font-mono text-[13px] leading-6">
                  <ul className="flex flex-wrap text-fg [&>li+li]:before:mx-2 [&>li+li]:before:text-fg-decor [&>li+li]:before:content-['·']">
                    {c.core.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                  <ul className="flex flex-wrap text-fg-3 [&>li+li]:before:mx-2 [&>li+li]:before:text-fg-decor [&>li+li]:before:content-['·']">
                    {c.also.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            )
          })}
        </dl>
        <p className="mt-5 font-mono text-xs leading-4 text-fg-3">
          Brighter: daily drivers. Dimmer: used, with less depth.
        </p>
      </div>
    </div>
  )
}
