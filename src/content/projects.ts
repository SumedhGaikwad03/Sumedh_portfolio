export interface DiagramNode {
  id: string;
  label: string;
  role: string;
  description: string;
  column: number;
  row: number;
}

export interface ProjectDecision {
  title: string;
  detail: string;
  tradeoff: string;
}

export interface ProjectDiagram {
  id: string;
  title: string;
  columns: number;
  nodes: DiagramNode[];
  flows: string[];
  textEquivalent: string;
}

export interface ProjectItem {
  slug: "perps" | "atrio" | "virtual2reality";
  name: string;
  oneLiner: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  hostingSummary?: string;
  stack: string[];
  problem: string;
  points: string[];
  deployment?: string;
  diagram: ProjectDiagram;
  decisions: ProjectDecision[];
}

export const projectsData: ProjectItem[] = [
  {
    slug: "perps",
    name: "Perps (PackBag)",
    oneLiner:
      "Event-driven perpetual futures exchange with a deterministic in-memory matching and risk engine.",
    tags: ["Bun", "Express 5", "Redis Streams", "PostgreSQL", "AWS EC2"],
    liveUrl: "https://packbag.sumedhgaikwad.com",
    githubUrl: "https://github.com/SumedhGaikwad03/Perps",
    stack: [
      "Bun + Turborepo",
      "Express 5",
      "Redis 7 Streams & Pub/Sub",
      "PostgreSQL + Prisma 7",
      "React 19",
    ],
    problem:
      "Perpetual futures matching, initial margin checks, and live L2 orderbook updates cannot wait on synchronous relational database transactions, yet every accepted order, fill, position change, and funding transfer must stay durable.",
    points: [
      "Deterministic in-memory matching engine consuming commands sequentially from the Redis 'engine' stream on a single event loop.",
      "Risk manager validating leverage and maintenance margin with a 1-second liquidation sweeper and hourly funding rate settlements.",
      "Redis consumer-group persistence worker (apps/db-events) coalescing and committing fills, orders, positions, and balances to PostgreSQL.",
      "Live L2 orderbook depth, trade prints, mark prices, and private account state streamed over Bun native WebSockets via Redis Pub/Sub and Hash mirrors.",
    ],
    deployment:
      "Hosted on an AWS EC2 Ubuntu VM behind Cloudflare Tunnel and Caddy. Docker Compose runs the infrastructure services (PostgreSQL 16 and Redis 7 bound to localhost); the application services (engine, db-events, backend, ws, and bots) run under PM2, built and deployed through GitHub Actions CI and SSH.",
    diagram: {
      id: "perps-arch",
      title: "Event-Driven Exchange Topology",
      columns: 4,
      nodes: [
        {
          id: "web",
          label: "Web terminal",
          role: "apps/web (React 19)",
          description:
            "Vite + React trading terminal with TradingView charts and L2 ladders; sends authenticated REST orders and subscribes to live WebSocket topics.",
          column: 1,
          row: 1,
        },
        {
          id: "rest",
          label: "REST gateway",
          role: "apps/backend (Express 5)",
          description:
            "Validates JWTs and order payloads, pushes commands onto Redis stream 'engine', and awaits synchronous Pub/Sub loopback replies by UUID.",
          column: 2,
          row: 1,
        },
        {
          id: "stream-engine",
          label: "Redis stream 'engine'",
          role: "Command log",
          description:
            "Ordered Redis 7 Stream decoupling HTTP order ingestion from deterministic matching execution.",
          column: 3,
          row: 1,
        },
        {
          id: "engine",
          label: "Matching engine",
          role: "apps/engine (Bun)",
          description:
            "Single-threaded L2 price-time matcher, risk engine, 1s liquidation sweeper, and hourly funding processor hydrated from PostgreSQL at boot.",
          column: 4,
          row: 1,
        },
        {
          id: "binance",
          label: "Binance Futures WS",
          role: "Mark price oracle",
          description:
            "External WebSocket feed streaming live mark prices into the matching and risk engine for liquidation and funding calculations.",
          column: 4,
          row: 2,
        },
        {
          id: "ws-gateway",
          label: "WebSocket gateway",
          role: "apps/ws (Bun WS)",
          description:
            "Reads instant depth snapshots from Redis Hashes on connect and fans out Pub/Sub updates to connected web terminals.",
          column: 1,
          row: 2,
        },
        {
          id: "pubsub",
          label: "Redis Pub/Sub",
          role: "Broadcast & mirrors",
          description:
            "Broadcasts depth, trades, mark prices, and private user fills while storing Redis Hash snapshots for zero-lag queries.",
          column: 2,
          row: 2,
        },
        {
          id: "stream-db",
          label: "Redis stream 'db-events'",
          role: "Durability queue",
          description:
            "Asynchronous event stream buffering fills, order updates, positions, and wallet changes off the matching hot path.",
          column: 3,
          row: 2,
        },
        {
          id: "db-worker",
          label: "DB worker",
          role: "apps/db-events",
          description:
            "Consumer-group worker coalescing batches of engine events and writing atomic Prisma transactions.",
          column: 3,
          row: 3,
        },
        {
          id: "postgres",
          label: "PostgreSQL",
          role: "Prisma 7 (Docker)",
          description:
            "Durable relational source of truth for users, wallets, markets, orders, fills, and positions.",
          column: 4,
          row: 3,
        },
      ],
      flows: [
        "Web terminal -> REST gateway -> Redis stream 'engine' -> Matching engine",
        "Binance Futures WS -> Matching engine (live mark prices)",
        "Matching engine -> Redis Pub/Sub -> WebSocket gateway -> Web terminal",
        "Matching engine -> Redis stream 'db-events' -> DB worker -> PostgreSQL",
      ],
      textEquivalent:
        "Web terminal sends orders to the Express 5 REST gateway, which writes to Redis stream 'engine' and receives synchronous Pub/Sub loopback replies. The single-threaded Matching engine consumes 'engine' while ingesting mark prices from Binance Futures WS, publishes live updates over Redis Pub/Sub through the Bun WebSocket gateway back to the Web terminal, and emits durability events to Redis stream 'db-events' where the DB worker persists transactions to PostgreSQL.",
    },
    decisions: [
      {
        title: "Single-threaded matching loop",
        detail:
          "Consuming Redis stream 'engine' sequentially in apps/engine eliminates lock contention and ordering races across limit and market fills.",
        tradeoff:
          "Throughput per engine process is bounded by one core; scaling horizontally means sharding symbols across independent engine instances.",
      },
      {
        title: "Per-instance Pub/Sub loopback",
        detail:
          "REST requests register a deferred promise keyed by loopbackId UUID so Express returns synchronous HTTP outcomes over an asynchronous stream.",
        tradeoff:
          "Requires tracking in-flight promise maps with a 10s timeout on each gateway instance.",
      },
      {
        title: "PM2 for apps, Docker Compose for infra",
        detail:
          "PostgreSQL 16 and Redis 7 run inside Docker Compose bound to localhost, while Bun application processes run directly under PM2 behind Caddy and Cloudflare Tunnel.",
        tradeoff:
          "Single-VM deployment simplifies operations and exposes only SSH port 22, trading off multi-node high availability.",
      },
    ],
  },
  {
    slug: "atrio",
    name: "Atrio",
    oneLiner:
      "Real-time collaborative notes and tasks with multi-tab presence and edit locks.",
    tags: ["TypeScript", "Express 5", "Socket.io", "MongoDB", "React 18"],
    liveUrl: "https://atrio.sumedhgaikwad.com",
    githubUrl: "https://github.com/SumedhGaikwad03/ATRIO",
    hostingSummary: "Frontend deployed on Vercel; backend deployed on Render.",
    stack: [
      "React 18",
      "Express 5",
      "Zod",
      "MongoDB (Mongoose 8)",
      "Socket.io 4",
      "TypeScript (End-to-End)",
    ],
    problem:
      "Lightweight note apps are typically single-user or rely on polling, while naive WebSocket trackers flash offline whenever a user closes one browser tab or refreshes while keeping another tab open.",
    points: [
      "Full JavaScript-to-TypeScript migration across React 18 frontend, Express 5 backend, and shared DTO/Socket contracts.",
      "Connection-counted presence map across tabs (Map<roomId, Map<userId, socketCount>>) preventing premature offline flickers.",
      "Live note edit locks ('Editing...') broadcast across room sockets with automatic lock release on departure or disconnect.",
      "Item-level optimistic UI reconciliation and failure rollback without overwriting concurrent collaborator updates.",
      "passwordChangedAt JWT revocation checked on both HTTP middleware and Socket.io handshakes.",
      "Jest verification suite: 15 suites / 57 tests on the frontend and 2 suites / 8 tests on the backend.",
    ],
    diagram: {
      id: "atrio-arch",
      title: "Dual-Channel Persistence & Realtime Sync",
      columns: 3,
      nodes: [
        {
          id: "client",
          label: "React client",
          role: "React 18 on Vercel",
          description:
            "Feature-sliced Vite SPA with optimistic note/task mutations, item-level rollback, and typed Socket.io listeners.",
          column: 1,
          row: 1,
        },
        {
          id: "rest-api",
          label: "REST API (Express + Zod)",
          role: "Express 5 on Render",
          description:
            "Validates requests with Zod, verifies JWT + passwordChangedAt and room membership, and persists mutations before broadcasts occur.",
          column: 2,
          row: 1,
        },
        {
          id: "mongodb",
          label: "MongoDB",
          role: "Mongoose 8",
          description:
            "Stores users, rooms, notes, and tasks, with Mongoose pre('findOneAndDelete') hooks cascading child document cleanup on last member exit.",
          column: 3,
          row: 1,
        },
        {
          id: "socketio",
          label: "Socket.io server",
          role: "Presence map & edit locks",
          description:
            "Authenticates handshake JWTs, joins verified room channels, maintains reference-counted multi-tab presence, and broadcasts post-persistence room events.",
          column: 2,
          row: 2,
        },
      ],
      flows: [
        "React client <-> REST API (Express + Zod) <-> MongoDB",
        "React client <-> Socket.io server (presence map, edit locks)",
        "REST persistence succeeds first -> Socket.io emits room-scoped updates",
      ],
      textEquivalent:
        "The React client communicates bidirectionally with the Express 5 + Zod REST API for durable MongoDB persistence, and bidirectionally with the Socket.io server for multi-tab room presence and live note edit locks. Room broadcasts are emitted only after MongoDB persistence succeeds.",
    },
    decisions: [
      {
        title: "Persist via REST before broadcasting via Socket.io",
        detail:
          "MongoDB mutations complete through validated Express routes before Socket.io emits room updates to peers.",
        tradeoff:
          "Slightly higher author round-trip than pure socket writes, masked by immediate optimistic UI with item-level rollback on failure.",
      },
      {
        title: "In-memory reference-counted presence",
        detail:
          "presenceStore tracks open socket counts per (roomId, userId) so closing one tab does not mark a user offline.",
        tradeoff:
          "Presence state lives in single-node Render memory; scaling across multiple backend instances would require a Redis adapter.",
      },
      {
        title: "Stateless passwordChangedAt revocation",
        detail:
          "Comparing JWT iat timestamps against user.passwordChangedAt invalidates compromised sessions across HTTP and WebSockets without a token blacklist store.",
        tradeoff:
          "Requires checking the user record on authenticated requests and socket handshakes.",
      },
    ],
  },
  {
    slug: "virtual2reality",
    name: "Virtual2Reality",
    oneLiner:
      "Residential discovery platform and internal admin CRM built for a client.",
    tags: ["React 19", "Express 5", "PostgreSQL 17", "Prisma 7"],
    liveUrl: "https://www.virtual2reality.in/",
    githubUrl: "https://github.com/SumedhGaikwad03/virtual-reality",
    hostingSummary: "Frontend on Vercel; Express backend on Render.",
    stack: [
      "React 19",
      "Express 5",
      "PostgreSQL 17",
      "Prisma 7",
      "Cloudinary",
      "Web Push",
    ],
    problem:
      "A growing Pune real estate advisory firm outgrew a static Phase 1 landing page and Google Sheets lead tracking—needing an internal CRM for developers, projects, rentals, media, and leads alongside crawlable public property pages.",
    points: [
      "Public residential property discovery platform and internal admin CRM used daily by the client for developers, projects, unit configurations, rentals, media, and leads.",
      "Tara, a 100% database-grounded property advisor guiding buyers across live published inventory without hallucinated listings.",
      "64-bit BigInt paise currency modeling preventing floating-point roundoff errors across Crore and Lakh denominations.",
      "Pre-flight DNS resolution and private/loopback IP address checks protecting listing import scraping against SSRF.",
      "Server-rendered SEO pages (metadata, JSON-LD, and sitemap.xml) generated by Express on Render and served through Vercel rewrites.",
    ],
    diagram: {
      id: "v2r-arch",
      title: "Public Discovery, SEO Rewrites & Admin CRM",
      columns: 4,
      nodes: [
        {
          id: "browser",
          label: "Browser",
          role: "Buyers & Admin CRM users",
          description:
            "Property buyers exploring listings and Tara advisor, plus firm staff managing inventory and leads inside the CRM.",
          column: 1,
          row: 1,
        },
        {
          id: "vercel",
          label: "Vercel (SPA and rewrites)",
          role: "Static SPA + route proxy",
          description:
            "Serves the React 19 Vite SPA and proxies /api/*, /sitemap.xml, and crawler-ready SEO routes to Express on Render via vercel.json rewrites.",
          column: 2,
          row: 1,
        },
        {
          id: "express",
          label: "Express on Render",
          role: "API & server-rendered SEO",
          description:
            "6-tier Express 5 TypeScript backend handling public search, Admin CRM CRUD, SSRF-checked listing imports, and server-rendered SEO HTML responses.",
          column: 3,
          row: 1,
        },
        {
          id: "prisma",
          label: "Prisma 7",
          role: "@prisma/adapter-pg",
          description:
            "Type-safe repository layer enforcing double-publication guards and BigInt paise conversions.",
          column: 4,
          row: 1,
        },
        {
          id: "postgresql",
          label: "PostgreSQL 17",
          role: "Relational store",
          description:
            "Stores Developer, Project, Configuration, RentalProperty, Lead, RentalEnquiry, Media, Admin, and PushSubscription entities.",
          column: 4,
          row: 2,
        },
        {
          id: "cloudinary",
          label: "Cloudinary",
          role: "Media storage",
          description:
            "Streams IMAGE, VIDEO, and DOCUMENT assets from Multer memory buffers without saving files to local container disks.",
          column: 3,
          row: 2,
        },
        {
          id: "webpush",
          label: "Web Push",
          role: "VAPID notifications",
          description:
            "Delivers instant browser push alerts to team admins when new property or rental leads arrive.",
          column: 2,
          row: 2,
        },
      ],
      flows: [
        "Browser -> Vercel (SPA and rewrites) -> Express on Render (API and server-rendered SEO pages) -> Prisma -> PostgreSQL",
        "Express on Render -> Cloudinary (memory-buffered media uploads)",
        "Express on Render -> Web Push (real-time CRM lead notifications)",
      ],
      textEquivalent:
        "Browser requests reach Vercel, which serves the React 19 SPA and routes API and SEO paths through vercel.json rewrites to Express on Render. Express generates server-rendered SEO pages and handles CRM and discovery workflows through Prisma into PostgreSQL 17, while streaming media to Cloudinary and dispatching Web Push lead notifications.",
    },
    decisions: [
      {
        title: "Server-rendered SEO via Vercel rewrites to Express",
        detail:
          "Crawler-facing routes rewrite through vercel.json to Express on Render, which renders metadata and Schema.org HTML directly from live PostgreSQL state.",
        tradeoff:
          "SEO HTML responses depend on the Render backend warm path rather than running inside Vercel Edge functions.",
      },
      {
        title: "DNS pre-flight SSRF checks on listing imports",
        detail:
          "import/scraper.ts resolves DNS and rejects private, loopback, and link-local IPv4/IPv6 ranges before opening HTTP requests (with a 2 MB byte cap and 10s timeout).",
        tradeoff:
          "Adds an asynchronous lookup step before fetching external property pages.",
      },
      {
        title: "64-bit BigInt pricing in paise",
        detail:
          "Normalizing Crore and Lakh inputs into integer paise inside PostgreSQL removes IEEE-754 decimal drift.",
        tradeoff:
          "Requires explicit BigInt-to-string serialization across API boundaries.",
      },
    ],
  },
];
