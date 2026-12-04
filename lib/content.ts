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
export const site = { name: "Sainath Manda", role: "Backend & Systems Engineer", location: "India", tz: "Asia/Kolkata", tzLabel: "IST", email: "sainathmanda777@gmail.com", url: "https://sainath.root10x.in", github: "https://github.com/sainathmanda7", linkedin: "https://linkedin.com/in/sainath-manda", codeforces: "https://codeforces.com/profile/sainathcodes", resume: "/images/SainathMResume.pdf", available: true } as const
export const hero = { eyebrow: "BACKEND & AI SYSTEMS ENGINEER · INDIA", 
h1: "Turning complex backend and AI architectures into resilient production software", 
bio: ["I’m Sainath Manda, a software engineer working primarily in Go, Python, and TypeScript. I design multi-tenant backends, low-latency streaming services, and fault-tolerant AI workflows focusing on reliability, guardrails, and clean architecture over fragile prototypes.", "Merged open-source contributions to [OpenTelemetry Go](https://github.com/open-telemetry/opentelemetry-go-contrib), [Meshery](https://github.com/meshery/meshery), and [HPX](https://github.com/STEllAR-GROUP/hpx), alongside shipping production web and AI automation systems for real businesses."] }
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
    id: "tripgraph-engine",
    index: "02",
    name: "TRIPGRAPH ENGINE",
    category: "AI + OPTIMIZATION",
    statusLabel: "Live",
    statusTone: "live",
    ciBadge: "CI: 78/78 Passed",
    summary: "Neuro-symbolic itinerary verification and incremental replanning engine combining mathematical constraint optimization, three-valued logic, and isolated solver execution to repair multi-city travel schedules without modifying untouched itinerary components.",
    rows: [
      { label: "Stack", value: "Python · FastAPI · OR-Tools CP-SAT · Pydantic v2 · SQLite · SSE" },
      { label: "CI Verified", value: "78 automated tests · 88% statement coverage · DST and timezone checks · concurrency and commit-fencing tests · solver isolation" },
      { label: "Seeded Data", value: "5-day Tokyo → Kyoto itinerary · 2 hotels · 1 Shinkansen leg · 6 activities · seeded venue and closure evidence" },
      { label: "Best Practices", value: "0.0% unintended blast radius outside dirty scope · 13.7ms local p50 edit latency · 5.36× speedup over full-trip replanning at 40 activities" },
    ],
    links: [
      { label: "Demo", href: "https://tripgraph-engine.onrender.com/docs" },
      { label: "Seeded Fixtures", href: "https://github.com/sainathmanda7/tripgraph-engine/tree/main/examples" },
      { label: "CI Run", href: "https://github.com/sainathmanda7/tripgraph-engine/actions/runs/47047416394" },
      { label: "Core Code", href: "https://github.com/sainathmanda7/tripgraph-engine/tree/main/src" },
    ],
    spec: {
      command: "pytest -v --cov=src tests/",
      sampleInput: `POST /v1/itinerary/replan
{
  "fixture": "tokyo_kyoto_5d",
  "dirty_node": "act_tsukiji_lunch",
  "event": "venue_closed_tuesday"
}`,
      verifiedOutput: `{
  "status": "repaired_locally",
  "untouched_nodes_modified": 0,
  "p50_edit_latency_ms": 13.7,
  "solver_state": "OPTIMAL"
}`,
      diagramNodes: ["Itinerary Graph", "Dirty-Scope Slice", "3-Valued Logic Check", "OR-Tools CP-SAT", "Fenced Commit"],
      tradeoffs: [
        "Restricts CP-SAT replanning to the minimal dirty subgraph so untouched legs and hotel bookings experience 0.0% unintended blast radius.",
        "Runs solver execution in isolated contexts with commit fencing to prevent partial mutations under concurrent edit requests.",
      ],
      bottleneck: "At 10x itinerary density (>400 coupled constraints), single-process CP-SAT search times out on cross-day windows; mitigated via per-day hierarchical decomposition.",
    },
  },
  {
    id: "heal-cli",
    index: "03",
    name: "HEAL-CLI",
    category: "AI + SYSTEMS",
    statusLabel: "Published",
    statusTone: "live",
    ciBadge: "Last CI: Passed",
    summary: "AI-powered self-healing command-line execution proxy that intercepts runtime failures, extracts semantic code context through gopls, explores candidate patches using Monte Carlo Tree Search, and validates fixes inside isolated Linux namespaces before modifying source files.",
    rows: [
      { label: "Stack", value: "Go · Linux · PTY · gopls · JSON-RPC · OpenAI-compatible LLM APIs · Linux User Namespaces" },
      { label: "CI Verified", value: "Table-driven Go tests · go test ./... · go build ./... · GitHub Actions" },
      { label: "Seeded Data", value: "Reproducible runtime failure examples · adversarial test payloads · sandboxed patch-validation scenarios" },
      { label: "Best Practices", value: "Parallel MCTS candidate exploration · rootless sandboxing · SHA-256 crash-cycle detection · bounded execution with context timeouts · transparent PTY forwarding" },
    ],
    links: [
      { label: "Demo", href: "https://github.com/sainathmanda7/heal-cli#demo" },
      { label: "Seeded Fixtures", href: "https://github.com/sainathmanda7/heal-cli/tree/main/testdata" },
      { label: "CI Run", href: "https://github.com/sainathmanda7/heal-cli/actions" },
      { label: "Core Code", href: "https://github.com/sainathmanda7/heal-cli/tree/main" },
    ],
    spec: {
      command: "go test -v ./...",
      sampleInput: `$ heal -- go run ./cmd/worker
panic: nil pointer dereference in handler.go:42
sha256_sig: 9c4e1b...`,
      verifiedOutput: `gopls_context: resolved symbol *Config
mcts_candidates: 6 evaluated in userns (/tmp/heal-8a1f)
verified_patch: exit 0 -> applied to handler.go`,
      diagramNodes: ["PTY Proxy", "SHA-256 Crash Hash", "gopls Context", "Parallel MCTS", "Linux userns Verify"],
      tradeoffs: [
        "Verifies every candidate patch inside a rootless Linux user namespace before touching working-tree files, trading repair latency for zero unverified writes.",
        "Tracks SHA-256 crash signatures to break infinite self-healing loops deterministically.",
      ],
      bottleneck: "At 10x patch branching, cold gopls workspace initialization dominates candidate turn time; mitigated by keeping a warm JSON-RPC language server session per repo.",
    },
  },
  {
    id: "mockfy",
    index: "04",
    name: "MOCKFY",
    category: "AI + REAL-TIME VOICE",
    statusLabel: "Public",
    statusTone: "live",
    ciBadge: "DEV BRANCH",
    summary: "Real-time, voice-to-voice AI mock interview platform that analyzes candidate resumes and GitHub repositories, generates personalized interviewer context, and conducts interactive spoken technical interviews using Gemini Live API over persistent WebSocket connections.",
    rows: [
      { label: "Stack", value: "React 19 · TypeScript · Go · WebSockets · Gemini Live API · PostgreSQL (Neon) · Clerk · Web Audio API" },
      { label: "CI Verified", value: "Go backend modules · TypeScript/Vite build tooling · Turbo monorepo scripts. No comprehensive passing project CI suite verified." },
      { label: "Seeded Data", value: "Resume PDF input · GitHub repository context · Candidate interview profiles · User/AI transcript records · Structured evaluation output" },
      { label: "Best Practices", value: "Persistent bidirectional WebSocket streaming · Go concurrent audio handling · PDF extraction · GitHub API integration · Structured Gemini JSON responses · Neon PostgreSQL persistence" },
    ],
    links: [
      { label: "Demo", href: "https://github.com/sainathmanda7/Mockfy#demo" },
      { label: "Backend", href: "https://github.com/sainathmanda7/Mockfy/tree/dev/apps/backend" },
      { label: "Frontend", href: "https://github.com/sainathmanda7/Mockfy/tree/dev/apps/frontend" },
      { label: "Core Code", href: "https://github.com/sainathmanda7/Mocfy" },
    ],
    spec: {
      command: "turbo run build && go test ./apps/backend/...",
      sampleInput: `WS /ws/interview (PCM16 16kHz audio + resume/github context)
{ "candidate": "profile_42", "repo": "sainathmanda7/heal-cli" }`,
      verifiedOutput: `gemini_live_stream: connected (bidirectional audio)
transcript_persisted: neon_pg (session_id=iv_903)
evaluation: { "architecture_depth": 9, "follow_ups": 4 }`,
      diagramNodes: ["Web Audio API", "Go WS Gateway", "Resume + GitHub Ctx", "Gemini Live API", "Neon PostgreSQL"],
      tradeoffs: [
        "Streams raw PCM audio over persistent bidirectional WebSockets instead of turn-based REST uploads to keep spoken interviewer latency conversational.",
        "Separates Go concurrent audio relay from structured JSON post-interview evaluation so transcript persistence never blocks live voice frames.",
      ],
      bottleneck: "At 10x concurrent voice rooms, per-connection Go goroutine audio buffers and upstream Gemini Live sockets scale linearly; resolved by stateless WS sharding with sticky session routing.",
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
export const experience = [{gutter:"2025–26",role:"Co-Founder & Lead Engineer",org:"Root10X",href:"https://root10x.in",dates:"May 2025 – Aug 2026",meta:"root10x.in · India",bullets:["Built and deployed SaaS products & multi-tenant backend services.","Established end-to-end AI automations in businesses.","Scoped requirements directly with hospitality founders and shipped production-grade direct-booking websites and AI voice/receptionist workflows end-to-end."]}] as const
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
export const capabilities = [
  { label: "Systems", core: ["C", "C++", "Go", "Linux"], also: ["CMake", "Bash"] },
  { label: "Backend", core: ["Go", "Python", "Node.js", "TypeScript", "FastAPI", "RabbitMQ"], also: ["Django", "Java", "Spring Boot"] },
  { label: "Data", core: ["PostgreSQL", "Redis", "Prisma", "Drizzle"], also: ["Kafka", "MongoDB", "MySQL", "SQLite", "Apache Spark"] },
  { label: "Infrastructure", core: ["AWS", "Docker", "Terraform", "Kubernetes"], also: ["Jenkins", "CloudWatch", "Grafana", "GCP"] },
  { label: "Frontend", core: ["TypeScript", "React", "Next.js", "React Native"], also: ["Expo", "TanStack Query", "Zustand", "Redux"] },
  { label: "Applied AI", core: ["Pydantic AI", "Gemini Live"], also: ["Claude Code", "Cursor", "GitHub Copilot", "Codex"] },
] as const
export type NoteEntry = {
  id: string
  index: string
  tag: string
  date: string
  title: string
  blurb: string
  href: string
  published: boolean
}
export const notes: NoteEntry[] = [
  {
    id: "containers-future-vms",
    index: "01",
    tag: "VIRTUALIZATION",
    date: "Medium",
    title: "Can Containers be the future VM’s?",
    blurb: "Exploring isolation boundaries, kernel sharing, and where containers compete with traditional virtual machines.",
    href: "https://medium.com/@root10xsudo/can-containers-be-the-future-vms-b116f0c046d4?sharedUserId=root10xsudo",
    published: true,
  },
  {
    id: "containers-biggest-problem",
    index: "02",
    tag: "CONTAINERS",
    date: "Medium",
    title: "How Containers Solved One of Software Engineering’s Biggest Problems",
    blurb: "Why environment parity, reproducible builds, and isolated packaging changed how software ships to production.",
    href: "https://medium.com/@root10xsudo/how-containers-solved-one-of-software-engineerings-biggest-problems-19047502a9bc?sharedUserId=root10xsudo",
    published: true,
  },
  {
    id: "chasing-kernel-warning",
    index: "03",
    tag: "LINUX KERNEL",
    date: "Medium",
    title: "Chasing a Kernel Warning — My Linux Contribution",
    blurb: "Tracing a real Linux kernel warning down to its root cause, writing the fix, and navigating upstream review.",
    href: "https://medium.com/@root10xsudo/chasing-a-kernel-warning-my-linux-contribution-2126b48fefed?sharedUserId=root10xsudo",
    published: true,
  },
]
