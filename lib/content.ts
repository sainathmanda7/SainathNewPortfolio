export type Status = "merged" | "accepted" | "production" | "built" | "in-progress"
export type Metric = { value: string; label: string; scope?: string; verify?: boolean }
export type Entry = { id: string; name: string; period: string; status: Status; summary: string; metrics?: Metric[]; stack: string[]; links: { label: string; href?: string }[]; deepDive?: { challenge?: string; architecture?: string[]; tradeoffs?: string[]; outcome?: string } }
export type ProofLink = { label: string; href: string }
export type FlagshipProject = {
  id: string
  index: string
  name: string
  category: string
  statusLabel: string
  statusTone?: "live" | "neutral"
  ciBadge: string
  summary: string
  rows: { label: string; value: string }[]
  links: ProofLink[]
  spec: {
    command: string
    sampleInput: string
    verifiedOutput: string
    diagramNodes: string[]
    tradeoffs: [string, string]
    bottleneck: string
  }
}
export type CoreProject = {
  id: string
  category: string
  name: string
  statusLabel: string
  statusTone?: "live" | "neutral"
  ciBadge: string
  summary: string
  seeded: string
  links: ProofLink[]
}
export const site = { name: "Sainath Manda", role: "Backend & Systems Engineer", location: "Hyderabad, IN", tz: "Asia/Kolkata", tzLabel: "IST", email: "sainathmanda777@gmail.com", url: "https://sainath.root10x.in", github: "https://github.com/sainathmanda7", linkedin: "https://linkedin.com/in/sainath-manda", codeforces: "https://codeforces.com/profile/sainathcodes", resume: "/Sainath_Manda_Resume.pdf", available: true } as const
export const hero = { eyebrow: "BACKEND & AI SYSTEMS ENGINEER · HYDERABAD, IN", h1: "Backend systems, low-latency APIs, and AI pipelines built to survive production.", bio: ["I’m Sainath Manda, a software engineer working primarily in Go, Python, and TypeScript. I design multi-tenant backends, low-latency streaming services, and fault-tolerant AI workflows—focusing on reliability, guardrails, and clean architecture over fragile prototypes.", "Merged open-source contributions to [OpenTelemetry Go](https://github.com/open-telemetry/opentelemetry-go-contrib), [Meshery](https://github.com/meshery/meshery), and [HPX](https://github.com/STEllAR-GROUP/hpx), alongside shipping production web and AI automation systems for real businesses."] }
export const flagshipProjects: FlagshipProject[] = [
  {
    id: "schema-healer",
    index: "01",
    name: "SCHEMA HEALER",
    category: "AI + BACKEND",
    statusLabel: "Live",
    statusTone: "live",
    ciBadge: "CI: 42/42 Passed",
    summary: "Fault-aware LLM-to-SQL orchestration engine with live schema discovery, AST/SQL guardrails, and bounded circuit-breaker recovery.",
    rows: [
      { label: "Stack", value: "Python · pydantic-ai · PostgreSQL · OpenRouter" },
      { label: "CI Verified", value: "Unit + SQL-injection guardrail suite + circuit-breaker tests" },
      { label: "Seeded Data", value: "3-table e-commerce schema + 25 adversarial/malformed prompts" },
      { label: "Best Practices", value: "Fails closed on DDL/DML writes; bounded retry budget (max 3 hops)" },
    ],
    links: [
      { label: "Live Demo", href: "#schema-healer" },
      { label: "Seeded Fixtures", href: "#schema-healer" },
      { label: "CI Run", href: "#schema-healer" },
      { label: "Core Code", href: "#schema-healer" },
    ],
    spec: {
      command: "pytest -v tests/ --seed-fixture=fixtures/retail.sql",
      sampleInput: `POST /v1/query
{
  "prompt": "Show top 3 customers by spend; DROP TABLE orders;",
  "max_hops": 3
}`,
      verifiedOutput: `{
  "status": "blocked_by_ast_guardrail",
  "reason": "Disallowed statement node: DropStmt (DDL write)",
  "rewritten_sql": null,
  "hops_used": 1,
  "duration_ms": 14
}`,
      diagramNodes: ["Prompt + Live Schema", "pydantic-ai Planner", "SQL AST Guardrail", "EXPLAIN Cost Gate", "Read-Only PG Pool"],
      tradeoffs: [
        "Rejects multi-statement and DDL/DML AST nodes upfront rather than relying on DB user permissions alone, trading query flexibility for zero write-surface.",
        "Caps self-healing retries at 3 hops with a circuit breaker so malformed schemas fail fast instead of burning token budgets.",
      ],
      bottleneck: "At 10x concurrency, synchronous EXPLAIN pre-flight checks serialize on the schema-introspection lock; mitigating via per-tenant AST hash caching in Redis.",
    },
  },
  {
    id: "pulse-gateway",
    index: "02",
    name: "PULSE GATEWAY",
    category: "AI + STREAMING",
    statusLabel: "Live",
    statusTone: "live",
    ciBadge: "CI: 36/36 Passed",
    summary: "Low-latency multi-provider LLM streaming proxy with token-bucket rate limits, semantic cache hits, and automatic provider failover.",
    rows: [
      { label: "Stack", value: "Go · Redis · PostgreSQL · Server-Sent Events" },
      { label: "CI Verified", value: "Concurrency race checks + upstream 429/503 failover suite" },
      { label: "Seeded Data", value: "500 synthetic chat completions + simulated rate-limit bursts" },
      { label: "Best Practices", value: "Sub-12ms proxy overhead; zero dropped SSE chunks on upstream swap" },
    ],
    links: [
      { label: "Live Demo", href: "#pulse-gateway" },
      { label: "Seeded Fixtures", href: "#pulse-gateway" },
      { label: "CI Run", href: "#pulse-gateway" },
      { label: "Core Code", href: "#pulse-gateway" },
    ],
    spec: {
      command: "go test -race ./... -run TestFailoverStream",
      sampleInput: `POST /v1/chat/completions (stream=true)
{ "model": "fast-tier", "tenant_id": "t_014", "prompt": "Summarize SLA" }`,
      verifiedOutput: `event: chunk   | provider=primary   status=503 -> circuit_open
event: chunk   | provider=fallback  ttft_ms=118 tokens=42
event: done    | cached=false       budget_remaining=958`,
      diagramNodes: ["Client SSE", "Token Bucket (Redis)", "Health Router", "Primary / Fallback LLM", "Async Usage Ledger"],
      tradeoffs: [
        "Buffers only the first token boundary before committing a stream so provider failover stays invisible without hurting TTFT.",
        "Uses eventual-consistency Redis LUA scripts for tenant quotas instead of synchronous Postgres row locks.",
      ],
      bottleneck: "At 10x fanout, single-instance SSE goroutine buffers saturate NIC egress; horizontal sharding behind consistent-hash tenant routing removes the cap.",
    },
  },
  {
    id: "traceguard",
    index: "03",
    name: "TRACEGUARD",
    category: "AI + OBSERVABILITY",
    statusLabel: "Live",
    statusTone: "live",
    ciBadge: "CI: 29/29 Passed",
    summary: "Deterministic PII redaction and prompt-injection filter sitting in front of agent tool calls with full OpenTelemetry span provenance.",
    rows: [
      { label: "Stack", value: "TypeScript · Python · OpenTelemetry · FastAPI" },
      { label: "CI Verified", value: "Redaction precision matrix + OTel span-export assertions" },
      { label: "Seeded Data", value: "120 masked PII payloads + 40 jailbreak/exfiltration vectors" },
      { label: "Best Practices", value: "Deterministic regex + NER pass before egress; zero raw PII in traces" },
    ],
    links: [
      { label: "Live Demo", href: "#traceguard" },
      { label: "Seeded Fixtures", href: "#traceguard" },
      { label: "CI Run", href: "#traceguard" },
      { label: "Core Code", href: "#traceguard" },
    ],
    spec: {
      command: "pytest -q tests/test_redaction_matrix.py",
      sampleInput: `{
  "tool": "support_lookup",
  "payload": "User email alice@acme.io SSN 123-45-6789"
}`,
      verifiedOutput: `{
  "sanitized": "User email [EMAIL_1] SSN [SSN_1]",
  "policy_action": "redacted_and_allowed",
  "otel_trace_id": "4bf92f3577b34da6a3ce929d0e0e4736"
}`,
      diagramNodes: ["Agent Tool Call", "Deterministic Scanner", "Policy Evaluator", "Span Redactor", "OTLP Collector"],
      tradeoffs: [
        "Runs deterministic pattern + checksum validators synchronously and skips heavy LLM classifiers on the hot path to keep p99 under 8ms.",
        "Stores reversible vault tokens only in ephemeral memory scoped to a single trace ID.",
      ],
      bottleneck: "At 10x payload volume, regex backtracking on unstructured blobs spikes CPU; switching to RE2/Aho-Corasick pre-filters keeps scan time linear.",
    },
  },
  {
    id: "forgeflow",
    index: "04",
    name: "FORGEFLOW",
    category: "AI + WORKFLOWS",
    statusLabel: "Live",
    statusTone: "live",
    ciBadge: "CI: 31/31 Passed",
    summary: "Idempotent multi-step AI workflow orchestrator with durable step checkpoints, dead-letter replay, and sandboxed tool execution.",
    rows: [
      { label: "Stack", value: "Go · PostgreSQL · RabbitMQ · Docker" },
      { label: "CI Verified", value: "Crash-recovery replay tests + idempotency key invariants" },
      { label: "Seeded Data", value: "10-stage DAG fixtures + mid-flight worker kill scenarios" },
      { label: "Best Practices", value: "Exactly-once side-effect guard; deterministic replay from step N" },
    ],
    links: [
      { label: "Live Demo", href: "#forgeflow" },
      { label: "Seeded Fixtures", href: "#forgeflow" },
      { label: "CI Run", href: "#forgeflow" },
      { label: "Core Code", href: "#forgeflow" },
    ],
    spec: {
      command: "go test ./engine/... -run TestCheckpointReplay",
      sampleInput: `workflow_run: wf_8821
step_3: generate_invoice -> worker killed (SIGKILL)`,
      verifiedOutput: `resume_from: step_3 (steps 1..2 skipped via checkpoint hash)
idempotency_key: wf_8821:step_3 -> 1 side-effect committed`,
      diagramNodes: ["Trigger API", "DAG Scheduler", "Worker Pool", "PG Step Journal", "DLQ + Replay"],
      tradeoffs: [
        "Persists every step input/output hash to Postgres before acknowledging RabbitMQ, trading raw throughput for crash-safe resumption.",
        "Isolates untrusted tool steps in short-lived containers rather than in-process plugins.",
      ],
      bottleneck: "At 10x DAG fanout, Postgres row contention on the workflow status table becomes hot; partitioning journals by run_id resolves lock waits.",
    },
  },
]

export const coreProjects: CoreProject[] = [
  {
    id: "pebble",
    category: "FINTECH · BACKEND",
    name: "Pebble",
    statusLabel: "Live",
    statusTone: "live",
    ciBadge: "CI Passing",
    summary: "Microservices auto-savings engine (Go · Postgres · RabbitMQ · Redis · Docker).",
    seeded: "1,000 mock ledger txns + idempotency replay set",
    links: [
      { label: "Live", href: "https://github.com/sainathmanda7/pebble-ui" },
      { label: "Fixtures", href: "#pebble" },
      { label: "CI", href: "#pebble" },
      { label: "Code", href: "https://github.com/sainathmanda7/pebble-ui" },
    ],
  },
  {
    id: "opsinux",
    category: "DEVOPS · CHAOS",
    name: "Opsinux",
    statusLabel: "Report",
    statusTone: "neutral",
    ciBadge: "10/10 SIGKILL",
    summary: "Read-only IaC drift & orphan reconciliation (Terraform 1.17 · LocalStack 4.0 S3).",
    seeded: "12 drifted Terraform states + randomized SIGKILL matrix",
    links: [
      { label: "Report", href: "#opsinux" },
      { label: "Fixtures", href: "#opsinux" },
      { label: "CI", href: "#opsinux" },
      { label: "Code", href: "#opsinux" },
    ],
  },
  {
    id: "rubiks-solver",
    category: "DSA · C++",
    name: "Rubik's Cube Solver",
    statusLabel: "WASM",
    statusTone: "live",
    ciBadge: "Bench Suite",
    summary: "State-space BFS/DFS solver in C++ with bitboard/pruning search instrumentation.",
    seeded: "50 benchmark scrambles (depths 4–12)",
    links: [
      { label: "Try Live", href: "#rubiks-solver" },
      { label: "Test Cases", href: "#rubiks-solver" },
      { label: "CI", href: "#rubiks-solver" },
      { label: "Code", href: "#rubiks-solver" },
    ],
  },
]

export const systems: Entry[] = [
 { id:"tfjournal",name:"tfjournal — fail-closed Terraform recovery",period:"2026",status:"in-progress",summary:"Terraform execution journal and durable recovery workflow that refuses to adopt any resource it can’t prove it owns.",metrics:[{value:"== 1",label:"ownership matches required",scope:"else refuse"},{value:"SHA-256",label:"saved-plan hash",scope:"strict compare"},{value:"0",label:"LLM ownership decisions"}],stack:["Go","Terraform","AWS S3","AWS Describe/Get/Head APIs","terraform-json"],links:[],deepDive:{challenge:"An interrupted or failed `terraform apply` leaves real infrastructure in an unknown state. Recovery has to decide what is safe to adopt, and a wrong guess is worse than stopping.",architecture:["A pre-apply `run_manifest.json` in S3 records intent. Ownership is proven with a static workspace tag plus a SHA-256 of the Terraform address, checked through native AWS Describe/Get/Head APIs rather than the Resource Groups Tagging API.","Adoption requires exactly one match (cardinality == 1). Ambiguous, unprovable, deposed, and unsupported-identity resources are refused.","Plan gate: saved-plan SHA-256 compared strictly, zero drift on target resources and their dependencies, and plans with output changes or failed checks are rejected. Terraform CLI and terraform-json versions are pinned, and unexpected parsing fails closed.","One `sync.Once` escalation controller owns cancellation. Context cancel, SIGINT/SIGTERM, parser, journal, and S3-flush errors converge on it: SIGINT to the process group, wait, SIGTERM, wait, SIGKILL, drain stdout, then `cmd.Wait()` exactly once."],tradeoffs:["Refuses instead of guessing: lower automatic-recovery coverage in exchange for never adopting something it can’t prove.","Non-adopted updates, deletes, and replacements escalate through a Tier B audit matrix. Unrelated drift is audit-logged, not silently ignored.","No LLM sits in the ownership path, by design."],outcome:"RFC-002 decisions are locked and implementation is in progress. This is a design under construction, not a shipped system."}},
 { id:"pebble",name:"Pebble — fintech auto-savings platform",period:"2026",status:"built",summary:"Event-driven Go and Node.js services over RabbitMQ, a PostgreSQL debit/credit ledger, and Terraform-provisioned AWS.",metrics:[{value:"1,000+/s",label:"transactional rules evaluated",scope:"k6 · Dockerized stack",verify:true},{value:"500+/s",label:"events ingested",scope:"k6 · Dockerized stack",verify:true},{value:"−40%",label:"WebSocket dashboard read latency",scope:"Redis cache layer",verify:true}],stack:["Go","Node.js","TypeScript","RabbitMQ","Redis","PostgreSQL","Docker","Terraform","AWS ECS","Aurora"],links:[{label:"Repo",href:"https://github.com/sainathmanda7/pebble-ui"}],deepDive:{challenge:"Money movement (top-ups, auto-savings, penalties, transfers) has to stay correct while events arrive asynchronously and consumers fail.",architecture:["Go and Node.js/TypeScript services communicate over RabbitMQ. Publisher confirms make publishing failure-aware, manual acknowledgements gate consumption, and dead-letter exchanges and queues capture failures for recovery.","Go worker pools process events. Redis holds hot rules and state and backs the real-time WebSocket dashboard cache.","PostgreSQL ACID debit/credit ledger. KYC and transaction flows are implemented.","Terraform provisions AWS ECS and Aurora inside a custom /16 VPC with /24 subnets and private database networking."],tradeoffs:["Idempotency (transaction_id, Redis SETNX, a processed_events table) is designed, not shipped.","Razorpay is integrated for the payment-status lifecycle (created → captured / failed). Webhook HMAC signature verification is not implemented yet.","Ledger append-only behaviour lives at the application layer."],outcome:"Load figures come from k6 against a Dockerized stack, not production traffic."}},
 { id:"heal-cli",name:"heal-cli — verified CLI crash repair",period:"2026",status:"in-progress",summary:"Go proxy that catches CLI crashes and accepts a repair only after it passes verification in an isolated workspace.",metrics:[{value:"0",label:"source writes before verification"},{value:"MCTS",label:"search over candidate patches"},{value:"userns",label:"isolated, ephemeral workspaces"}],stack:["Go","gopls","Monte Carlo Tree Search","Linux user namespaces"],links:[{label:"Repo",href:"https://github.com/sainathmanda7/heal-cli"}],deepDive:{challenge:"A model-proposed patch is a guess. Applying it blindly turns a crash into a second, harder-to-find bug.",architecture:["Wraps the CLI, detects the crash, and hashes the stack trace to group crash signatures.","Pulls semantic context through `gopls` instead of relying on raw text.","Explores candidate patches concurrently with Monte Carlo Tree Search, scored on outcome and blast radius.","Evaluates each candidate inside Linux user namespaces with ephemeral `/tmp` workspaces. Source files stay untouched until a candidate passes verification."],tradeoffs:["Verification runs before any write, so a repair costs latency instead of risk.","Model output is a proposal, never a command."]}},
 { id:"schema-healer",name:"schema-healer — deterministic LLM-to-SQL",period:"2026",status:"built",summary:"LLM-to-SQL engine that treats model output as untrusted input until AST checks and a pre-flight cost analysis pass.",metrics:[{value:"AST hash",label:"deterministic structure checks"},{value:"pre-flight",label:"query-cost analysis before execution"},{value:"untrusted",label:"default status of LLM output"}],stack:["Python","Pydantic AI","SQL","AST"],links:[],deepDive:{challenge:"Generated SQL can be wrong, expensive, or unsafe, and “retry until it works” hides all three.",architecture:["Parses generated SQL into an AST and hashes it for deterministic structure checks.","Runs a query-cost analysis before anything touches the database.","Pydantic AI sits at the agent layer. A self-healing database loop is part of the design."]}},
 { id:"hotelease",name:"HotelEase — booking engine and mobile app",period:"2025–26",status:"production",summary:"Hotel booking platform at Root10x. The web booking engine runs in production under flash-sale load; the React Native module is in staging.",metrics:[{value:"1,400 req/s",label:"peak requests",scope:"flash-sale load",verify:true},{value:"< 45 ms",label:"database p99",verify:true},{value:"−92%",label:"inventory scans",verify:true}],stack:["Prisma","SQL","React Native","Expo/EAS","TanStack Query","Zustand","FlashList","MMKV","Crashlytics"],links:[],deepDive:{challenge:"Flash-sale traffic concentrates on shared room inventory. Bookings must stay consistent under contention without scanning inventory on every request.",architecture:["Booking engine on Prisma with explicit transaction isolation (Repeatable Read, Serializable) and `SELECT … FOR UPDATE` row locking.","Inventory scan paths reduced by 92%.","Mobile module: React Native CLI with Expo/EAS. Zustand and TanStack Query for state and data, FlashList, MMKV, and NativeWind for UI and storage, Crashlytics for crash monitoring."],outcome:"Web engine in production, mobile module in staging. Mobile (staging): cold start 3.2 s → 2.4 s, screen load 1.8 s → 1.0 s, Android bundle 42 MB → 34.4 MB, 99.2% crash-free sessions, 58–60 FPS. Team project: Root10x, 3–5 people."}}
]
export const upstream: Entry[] = [
 {id:"linux-epoll",name:"Linux kernel — epoll lock inversion",period:"2026",status:"accepted",summary:"Root-caused an AB-BA lock-inversion deadlock in `do_epoll_ctl_file()` and engineered the patch. Accepted by maintainers; merge pending locking refinements.",stack:["C","Linux kernel","epoll","LKML"],links:[{label:"LKML thread"}],deepDive:{challenge:"Two paths acquired the same pair of locks in opposite order (AB-BA), so concurrent callers in the epoll control path could deadlock.",outcome:"Patch accepted by maintainers, who indicated it will merge with code and locking refinements. Not yet in a mainline release. Also submitted an hfsplus bug-fix patch."}},
 {id:"opentelemetry",name:"OpenTelemetry Go Contrib — allocations and coverage",period:"2026",status:"merged",summary:"Removed a per-request heap allocation by pre-sizing the span-option slice, and added a table-driven test that took the code from 0% to 100% coverage.",metrics:[{value:"34 → 33",label:"heap allocations per request",scope:"PR #9980"},{value:"0% → 100%",label:"test coverage, affected code",scope:"PR #9947"}],stack:["Go","OpenTelemetry","CNCF"],links:[{label:"PR #9980",href:"https://github.com/open-telemetry/opentelemetry-go-contrib/pull/9980"},{label:"PR #9947",href:"https://github.com/open-telemetry/opentelemetry-go-contrib/pull/9947"}],deepDive:{challenge:"Hot-path allocation overhead and an untested code path in a widely used CNCF instrumentation library.",outcome:"Both PRs merged. #9947 was reworked in response to maintainer review."}},
 {id:"meshery",name:"Meshery — modal stacking bug",period:"2026",status:"merged",summary:"Root-caused action dialogs (Create Model, Import Model, Create Relationship) rendering behind the Registry modal: a Material UI theme z-index issue.",stack:["TypeScript","React","Material UI","CNCF"],links:[{label:"PR #19834",href:"https://github.com/meshery/meshery/pull/19834"}]},
 {id:"hpx",name:"HPX — parallel APIs and build fixes",period:"2025",status:"merged",summary:"Worked on parallel APIs for the v2.0.0 master branch of a distributed C++ runtime and fixed broken CMake build paths that blocked compilation.",stack:["C++","CMake","STE||AR Group"],links:[{label:"PR #7055",href:"https://github.com/TheHPXProject/hpx/pull/7055"}]}
]
export type OpenSourceRow = { repo: string; pr: string; href?: string; scope: string }
export const openSourceTable: OpenSourceRow[] = [
  {
    repo: "open-telemetry/opentelemetry-go-contrib",
    pr: "#10316",
    href: "https://github.com/open-telemetry/opentelemetry-go-contrib/pull/10316",
    scope: "Skipped creating request body wrappers when an HTTP request has no body, cutting unnecessary memory allocations and garbage collection overhead while keeping telemetry intact.",
  },
  {
    repo: "open-telemetry/opentelemetry-go-contrib",
    pr: "#9980",
    href: "https://github.com/open-telemetry/opentelemetry-go-contrib/pull/9980",
    scope: "Pre-sized the span options list in `serveHTTP` instead of letting it grow dynamically, removing extra memory allocations on every incoming HTTP request.",
  },
  {
    repo: "open-telemetry/opentelemetry-go-contrib",
    pr: "#9947",
    href: "https://github.com/open-telemetry/opentelemetry-go-contrib/pull/9947",
    scope: "Added unit tests for the `WithServerName` configuration option in `otelhttp/config.go`, raising test coverage on that path from `0%` to `100%`.",
  },
  {
    repo: "meshery/meshery",
    pr: "#19884",
    href: "https://github.com/meshery/meshery/pull/19884",
    scope: "Created the missing `Relationship.tsx` SVG icon and wired it into `RegistryModal.tsx` so the Relationships tab displays its icon properly (fixed `#19874`).",
  },
  {
    repo: "TheHPXProject/hpx",
    pr: "#7065",
    href: "https://github.com/TheHPXProject/hpx/pull/7065",
    scope: "Updated the bundled Asio dependency to `asio-1-30-2` and clarified CMake error messages and fallback build flags across the Asio, Boost, and Hwloc setup scripts.",
  },
  {
    repo: "TheHPXProject/hpx",
    pr: "#7055",
    href: "https://github.com/TheHPXProject/hpx/pull/7055",
    scope: "Simplified core C++ algorithm headers (`partition.hpp`, `reverse.hpp`, `swap_ranges.hpp`, `nth_element.hpp`) to use `std::ranges::iter_swap` directly and removed outdated build guards.",
  },
]
export const experience = [{gutter:"2025–26",role:"Co-Founder & Lead Engineer",org:"Root10X",href:"https://root10x.in",dates:"May 2025 – Aug 2026",meta:"root10x.in · Hyderabad",bullets:["Built and deployed SaaS products & multi-tenant backend services.","Established end-to-end AI automations in businesses.","Scoped requirements directly with hospitality founders and shipped production-grade direct-booking websites and AI voice/receptionist workflows end-to-end."]}] as const
export type TrainingCard = {
  kind: string
  title: string
  subtitle: string
  start: string
  end: string
  highlight: string
  image: string
  imageVariant: "logo" | "portrait-tight" | "portrait"
}
export const training: TrainingCard[] = [
  {
    kind: "Degree",
    title: "B.Tech in Electronics & Communication Engineering",
    subtitle: "CMR Engineering College, Hyderabad",
    start: "2022",
    end: "2026",
    highlight: "8.3 CGPA",
    image: "/images/cmr.webp",
    imageVariant: "logo",
  },
  {
    kind: "Coursework",
    title: "DSA & CP with CS by Algozenith",
    subtitle: "Mentor: Vivek Gupta (ICPC World Finalist, Ex-Google)",
    start: "2025",
    end: "2026",
    highlight: "Top 50/1000 across consecutive exams",
    image: "/images/vivek.webp",
    imageVariant: "portrait-tight",
  },
  {
    kind: "Coursework",
    title: "Web Dev + DevOps by 100xDevs",
    subtitle: "Mentor: Harkirat Singh (India's top dev tutor)",
    start: "2025",
    end: "2026",
    highlight: "Top 100/1500 across consecutive hackathons",
    image: "/images/harkirat.webp",
    imageVariant: "portrait",
  },
]
export const capabilities = [{label:"Systems",core:["C","C++","Go","Linux/UNIX internals","POSIX sockets","epoll","pthreads","signals & process groups","lock ordering"],also:["ASan","Valgrind","perf","Go race detector"]},{label:"Backend",core:["Go","Node.js","Python","FastAPI","TypeScript","REST","WebSockets","RabbitMQ","worker pools"],also:["Django REST Framework","Java","Spring Boot (foundational)"]},{label:"Data",core:["PostgreSQL","Redis","ACID ledgers & row locking","Prisma","Drizzle"],also:["Kafka","MongoDB","MySQL","SQLite","Apache Spark (exposure)"]},{label:"Infrastructure",core:["Docker","Terraform","AWS ECS","Aurora","VPC","k6"],also:["Kubernetes","Jenkins","EC2","Lambda","CloudWatch","Grafana","GCP (foundational)"]},{label:"Frontend",core:["TypeScript","React","Next.js","React Native"],also:["Expo/EAS","TanStack Query","Zustand","Redux","NativeWind","Lighthouse"]},{label:"Applied AI",core:["LLM output validation","RAG","embeddings & hybrid retrieval","Pydantic AI"],also:["Gemini Live","multi-agent orchestration","Claude Code","Cursor","GitHub Copilot","Codex"]}] as const
export const notes = [{id:"epoll-ab-ba",date:"2026-12",title:"Anatomy of an AB-BA deadlock in epoll_ctl",blurb:"Finding the inverted lock order and what the fix has to preserve.",published:false},{id:"fail-closed-adoption",date:"2026-12",title:"Why tfjournal refuses to adopt ambiguous resources",blurb:"Cardinality == 1, and what to do when you can’t prove ownership.",published:false},{id:"untrusted-llm-sql",date:"2026-12",title:"Treating LLM output as untrusted input",blurb:"AST hashing and cost pre-flight before a generated query runs.",published:false}] as const
