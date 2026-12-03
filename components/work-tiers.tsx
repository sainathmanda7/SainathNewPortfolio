"use client"

import { Fragment, useEffect, useState } from "react"
import type { CoreProject, FlagshipProject, ProofLink } from "@/lib/content"

function ProofAnchor({ link, compact = false }: { link: ProofLink; compact?: boolean }) {
  const external = link.href.startsWith("http")
  return (
    <a
      href={link.href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={
        compact
          ? "inline-flex items-center gap-1 font-mono text-xs text-fg-2 t-ui hover:text-fg"
          : "inline-flex items-center gap-1 rounded-sm border border-[#1f1f1f] bg-[#050505] px-2.5 py-1 font-mono text-xs text-fg-2 t-ui hover:border-line-hover hover:text-fg"
      }
    >
      <span>{link.label}</span>
      <span aria-hidden>↗</span>
    </a>
  )
}

function StatusCluster({
  statusLabel,
  statusTone = "live",
  ciBadge,
}: {
  statusLabel: string
  statusTone?: "live" | "neutral"
  ciBadge: string
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
      <span className="inline-flex items-center gap-1.5 text-fg-2">
        <span
          aria-hidden
          className={`size-1.5 rounded-full ${statusTone === "live" ? "bg-accent" : "bg-fg-3"}`}
        />
        {statusLabel}
      </span>
      <span className="rounded-sm border border-[#1f1f1f] bg-[#111111] px-2 py-0.5 text-fg">
        ✓ {ciBadge}
      </span>
    </div>
  )
}

function ArchitectureSvg({ nodes, title }: { nodes: string[]; title: string }) {
  const count = nodes.length
  const boxW = 132
  const gap = 28
  const padX = 8
  const totalW = padX * 2 + count * boxW + Math.max(0, count - 1) * gap
  const totalH = 64

  return (
    <div className="overflow-x-auto rounded-sm border border-[#1f1f1f] bg-[#050505] p-3">
      <svg
        viewBox={`0 0 ${totalW} ${totalH}`}
        role="img"
        aria-label={`${title} architecture diagram`}
        className="h-auto w-full min-w-[560px]"
      >
        {nodes.map((node, i) => {
          const x = padX + i * (boxW + gap)
          const y = 14
          const nextX = x + boxW
          const midY = y + 18
          return (
            <Fragment key={node}>
              <rect
                x={x}
                y={y}
                width={boxW}
                height={36}
                rx={3}
                fill="#0a0a0a"
                stroke="#2a2a2a"
                strokeWidth={1}
              />
              <text
                x={x + boxW / 2}
                y={midY + 4}
                textAnchor="middle"
                fill="#fafafa"
                fontSize="10"
                fontFamily="var(--font-geist-mono), ui-monospace, monospace"
              >
                {node}
              </text>
              {i < count - 1 && (
                <>
                  <line
                    x1={nextX + 2}
                    y1={midY}
                    x2={nextX + gap - 6}
                    y2={midY}
                    stroke="#525252"
                    strokeWidth={1}
                  />
                  <polygon
                    points={`${nextX + gap - 7},${midY - 3} ${nextX + gap - 2},${midY} ${nextX + gap - 7},${midY + 3}`}
                    fill="#737373"
                  />
                </>
              )}
            </Fragment>
          )
        })}
      </svg>
    </div>
  )
}

export function FlagshipCard({ project }: { project: FlagshipProject }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const syncHash = () => {
      if (decodeURIComponent(location.hash.slice(1)) === project.id) {
        setOpen(true)
      }
    }
    syncHash()
    window.addEventListener("hashchange", syncHash)
    return () => window.removeEventListener("hashchange", syncHash)
  }, [project.id])

  return (
    <article
      id={project.id}
      className="scroll-mt-16 border border-[#222222] bg-[#101010]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1f1f1f] px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-xs text-fg-3">{project.index}</span>
          <h3 className="font-mono text-[13px] font-medium tracking-[0.04em] text-fg">
            {project.name}
          </h3>
          <span className="rounded-sm border border-[#1f1f1f] bg-[#111111] px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.04em] text-fg-2">
            {project.category}
          </span>
        </div>
        <StatusCluster
          statusLabel={project.statusLabel}
          statusTone={project.statusTone}
          ciBadge={project.ciBadge}
        />
      </div>

      <div className="px-4 py-4 sm:px-5 sm:py-5">
        <p className="text-sm leading-[22px] text-fg-2 text-pretty">
          {project.summary}
        </p>

        <dl className="mt-4 divide-y divide-[#1f1f1f] border-y border-[#1f1f1f]">
          {project.rows.map((row) => (
            <div
              key={row.label}
              className="grid gap-1 py-2 font-mono text-xs sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-4"
            >
              <dt className="text-fg-3">{row.label}</dt>
              <dd className="text-fg-2">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1f1f1f] px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center gap-2">
          {project.links.map((link) => (
            <ProofAnchor key={link.label} link={link} />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls={`${project.id}-spec`}
          className="inline-flex items-center gap-1.5 rounded-sm border border-[#1f1f1f] bg-[#111111] px-2.5 py-1 font-mono text-xs text-fg t-ui hover:border-line-hover"
        >
          <span aria-hidden>{open ? "▴" : "▾"}</span>
          <span>Spec</span>
        </button>
      </div>

      <div
        id={`${project.id}-spec`}
        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-ui)] ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="space-y-5 border-t border-[#1f1f1f] bg-[#070707] px-4 py-5 sm:px-5">
            <div>
              <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-3">
                Exact Reproducible Command
              </p>
              <pre className="overflow-x-auto rounded-sm border border-[#1f1f1f] bg-[#050505] px-3 py-2 font-mono text-xs text-fg">
                <code>$ {project.spec.command}</code>
              </pre>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-3">
                  Sample Input
                </p>
                <pre className="h-full overflow-x-auto rounded-sm border border-[#1f1f1f] bg-[#050505] p-3 font-mono text-xs leading-5 text-fg-2">
                  <code>{project.spec.sampleInput}</code>
                </pre>
              </div>
              <div>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-3">
                  Verified Output
                </p>
                <pre className="h-full overflow-x-auto rounded-sm border border-[#1f1f1f] bg-[#050505] p-3 font-mono text-xs leading-5 text-fg">
                  <code>{project.spec.verifiedOutput}</code>
                </pre>
              </div>
            </div>

            <div>
              <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-3">
                Architecture Flow
              </p>
              <ArchitectureSvg nodes={project.spec.diagramNodes} title={project.name} />
            </div>

            <div className="grid gap-4 border-t border-[#1f1f1f] pt-4 md:grid-cols-2">
              <div>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-3">
                  Key Trade-offs
                </p>
                <ul className="space-y-2 text-xs leading-5 text-fg-2">
                  {project.spec.tradeoffs.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span aria-hidden className="font-mono text-fg-decor">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-3">
                  10x Bottleneck
                </p>
                <p className="text-xs leading-5 text-fg-2">{project.spec.bottleneck}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export function CoreProjectRow({ project }: { project: CoreProject }) {
  return (
    <article
      id={project.id}
      className="scroll-mt-16 px-4 py-4 t-ui hover:bg-[#111111]/60 sm:px-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-sm border border-[#1f1f1f] bg-[#111111] px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.04em] text-fg-2">
            {project.category}
          </span>
          <h3 className="text-[15px] font-medium tracking-[-0.01em] text-fg">
            {project.name}
          </h3>
        </div>
        <StatusCluster
          statusLabel={project.statusLabel}
          statusTone={project.statusTone}
          ciBadge={project.ciBadge}
        />
      </div>

      <p className="mt-2 text-sm leading-[22px] text-fg-2 text-pretty">
        {project.summary}
      </p>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1.5 font-mono text-xs text-fg-3">
        <span>Seeded: {project.seeded}</span>
        <span aria-hidden className="text-fg-decor">
          ·
        </span>
        <div className="flex flex-wrap items-center gap-3">
          {project.links.map((link) => (
            <ProofAnchor key={link.label} link={link} compact />
          ))}
        </div>
      </div>
    </article>
  )
}
