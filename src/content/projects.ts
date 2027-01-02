export interface DiagramNode {
  id: string;
  label: string;
  role: string;
  description: string;
  /** Desktop spatial canvas coordinates in percentages (0..100) */
  x: number;
  y: number;
}

export interface DiagramEdge {
  id: string;
  from: string;
  to: string;
  label: string;
  step: number;
  bidirectional?: boolean;
  curveOffset?: number;
}

export interface ProjectDecision {
  title: string;
  detail: string;
}

export interface ProjectDiagram {
  id: string;
  title: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  flows: string[];
  textEquivalent: string;
}

export interface ProjectItem {
  slug: "perps" | "atrio" | "virtual2reality";
  name: string;
  badge?: string;
  repoSlug: string;
  imageUrl: string;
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
    name: "PackBag",
    repoSlug: "SumedhGaikwad03/Perps",
    imageUrl: "/previews/perps.png",
    oneLiner:
      "A perpetual futures exchange with an in-memory order book, liquidations, auto-deleveraging, funding and crash recovery.",
    tags: ["Bun", "TypeScript", "Express 5", "Redis Streams", "PostgreSQL", "React 19", "AWS EC2"],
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
      "Matching futures orders, checking initial margin, and pushing live orderbook updates happen too quickly to wait on database commits — yet every fill, order update, and balance change still needs to be stored reliably.",
    points: [
      "A single-threaded in-memory matching engine reads commands cleanly from the Redis 'engine' stream so fills always happen in a predictable order.",
      "The risk manager validates leverage and margin in memory, runs a 1-second liquidation sweeper, handles Auto-Deleveraging (ADL), and settles hourly funding rates.",
      "A consumer-group persistence worker (apps/db-events) batches engine events from Redis and writes atomic transactions to PostgreSQL.",
      "Live orderbook depth, trades, mark prices, and private user state stream over Bun WebSockets fed by Redis Pub/Sub and Hash snapshots.",
    ],
    deployment:
      "Runs on an AWS EC2 Ubuntu VM behind Cloudflare Tunnel and Caddy. Docker Compose runs PostgreSQL 16 and Redis 7 bound to localhost, while the Bun and Node app services (engine, db-events, backend, ws, bots) run under PM2 with GitHub Actions CI and SSH deploys.",
    diagram: {
      id: "perps-arch",
      title: "Event-Driven Exchange Topology",
      nodes: [
        {
          id: "web",
          label: "Web terminal",
          role: "apps/web (React 19)",
          description:
            "Vite and React trading view with TradingView charts and L2 ladders; sends REST orders and listens to live WebSocket topics.",
          x: 13,
          y: 22,
        },
        {
          id: "rest",
          label: "REST gateway",
          role: "apps/backend (Express 5)",
          description:
            "Validates JWTs and order payloads, pushes commands onto Redis stream 'engine', and waits on a Pub/Sub loopback reply by UUID.",
          x: 38,
          y: 22,
        },
        {
          id: "stream-engine",
          label: "Redis stream 'engine'",
          role: "Command log",
          description:
            "Ordered Redis 7 Stream that separates incoming HTTP order requests from the matching engine loop.",
          x: 63,
          y: 22,
        },
        {
          id: "engine",
          label: "Matching engine",
          role: "apps/engine (Bun)",
          description:
            "Single-threaded price-time matcher, risk checker, 1s liquidation sweeper, and hourly funding runner loaded from PostgreSQL at startup.",
          x: 87,
          y: 22,
        },
        {
          id: "ws-gateway",
          label: "WebSocket gateway",
          role: "apps/ws (Bun WS)",
          description:
            "Fetches instant depth snapshots from Redis Hashes on connect and fans out Pub/Sub updates to web terminals.",
          x: 13,
          y: 56,
        },
        {
          id: "pubsub",
          label: "Redis Pub/Sub",
          role: "Broadcast & mirrors",
          description:
            "Broadcasts live depth, trades, mark prices, and fills while keeping Redis Hash snapshots ready for quick reads.",
          x: 38,
          y: 56,
        },
        {
          id: "stream-db",
          label: "Redis stream 'db-events'",
          role: "Durability queue",
          description:
            "Async stream buffering fills, order changes, positions, and wallet updates outside the hot matching path.",
          x: 63,
          y: 56,
        },
        {
          id: "binance",
          label: "Binance Futures WS",
          role: "Mark price oracle",
          description:
            "External WebSocket feed bringing live mark prices into the engine for liquidation and funding checks.",
          x: 87,
          y: 56,
        },
        {
          id: "db-worker",
          label: "DB worker",
          role: "apps/db-events",
          description:
            "Consumer-group worker batching engine events and saving them cleanly with Prisma transactions.",
          x: 38,
          y: 86,
        },
        {
          id: "postgres",
          label: "PostgreSQL",
          role: "Prisma 7 (Docker)",
          description:
            "Source of truth for users, wallets, markets, orders, fills, and open positions.",
          x: 63,
          y: 86,
        },
      ],
      edges: [
        { id: "e1", from: "web", to: "rest", label: "POST /order", step: 0, curveOffset: -84 },
        { id: "e2", from: "rest", to: "stream-engine", label: "xAdd", step: 1, curveOffset: -84 },
        { id: "e3", from: "stream-engine", to: "engine", label: "xReadGroup", step: 2, curveOffset: -84 },
        { id: "e4", from: "binance", to: "engine", label: "mark prices", step: 2, curveOffset: 24 },
        { id: "e5", from: "engine", to: "pubsub", label: "publish", step: 3, curveOffset: -58 },
        { id: "e6", from: "pubsub", to: "ws-gateway", label: "fanout", step: 4, curveOffset: 84 },
        { id: "e7", from: "ws-gateway", to: "web", label: "L2 WS stream", step: 4, curveOffset: -24 },
        { id: "e8", from: "engine", to: "stream-db", label: "xAdd db-events", step: 5, curveOffset: 44 },
        { id: "e9", from: "stream-db", to: "db-worker", label: "batch consume", step: 5, curveOffset: 36 },
        { id: "e10", from: "db-worker", to: "postgres", label: "Prisma tx", step: 6, curveOffset: 64 },
      ],
      flows: [
        "Web terminal -> REST gateway -> Redis stream 'engine' -> Matching engine",
        "Binance Futures WS -> Matching engine (live mark prices)",
        "Matching engine -> Redis Pub/Sub -> WebSocket gateway -> Web terminal",
        "Matching engine -> Redis stream 'db-events' -> DB worker -> PostgreSQL",
      ],
      textEquivalent:
        "Web terminal sends orders to the Express 5 REST gateway, which writes to Redis stream 'engine' and awaits a Pub/Sub reply. The single-threaded Matching engine reads 'engine' alongside Binance Futures WS mark prices, fans out live updates via Redis Pub/Sub and the WebSocket gateway back to the Web terminal, and logs durable events to 'db-events' for the DB worker to write to PostgreSQL.",
    },
    decisions: [
      {
        title: "In-memory matching for fast, ordered execution",
        detail:
          "Matching orders and checking margin directly against database queries is too slow when markets move fast. I kept the active order book and matching loop inside memory with a single sequential lock so every fill happens quickly and in strict order.",
      },
      {
        title: "Persistent data with a backup recovery path",
        detail:
          "An in-memory engine still has to survive crashes without losing open orders or balances. Events persist asynchronously to PostgreSQL while Redis snapshots speed up restarts — and if a snapshot is missing or corrupted, the engine automatically falls back to hydrating full state straight from PostgreSQL.",
      },
      {
        title: "Working through dozens of exchange edge cases",
        detail:
          "Happy-path matching is the easy part; real exchanges fail on partial fill margin releases, self-trade prevention, borderline liquidations, Auto-Deleveraging (ADL), and floating-point rounding crumbs. Using decimal.js strings across boundaries and explicit handlers for each edge case kept balances exact.",
      },
      {
        title: "Breaking a vast domain into clear boundaries",
        detail:
          "A perpetual futures exchange packs an enormous amount of business logic — order books, risk limits, mark prices, funding rates, live order feeds, and portfolio accounting. Separating API gateway, WebSocket fan-out, matching engine, and DB writer made a complex system understandable piece by piece.",
      },
    ],
  },
  {
    slug: "atrio",
    name: "Atrio",
    repoSlug: "SumedhGaikwad03/ATRIO",
    imageUrl: "/previews/atrio.jpg",
    oneLiner:
      "Shared rooms for notes and tasks, with live presence across tabs, edit locks and optimistic updates that roll back only the failed item.",
    tags: ["TypeScript", "React 18", "Express 5", "Socket.io", "MongoDB", "Zod"],
    liveUrl: "https://atrio.sumedhgaikwad.com",
    githubUrl: "https://github.com/SumedhGaikwad03/ATRIO",
    hostingSummary: "Frontend on Vercel; backend on Render.",
    stack: [
      "React 18",
      "Express 5",
      "Zod",
      "MongoDB (Mongoose 8)",
      "Socket.io 4",
      "TypeScript (End-to-End)",
    ],
    problem:
      "Conventional collaboration tools take too much setup just to share quick notes and tasks with teammates, while simple real-time apps break down when multiple browser tabs or concurrent edits overlap.",
    points: [
      "Plug-and-play shared rooms let teammates jump into shared sticky notes and task checklists immediately, including an instant zero-signup sandbox demo.",
      "Migrated the entire codebase from JavaScript to strict TypeScript across the React 18 frontend, Express 5 API, and shared Socket contracts.",
      "Connection-counted presence map tracks active sockets across tabs so closing one browser tab never flickers a teammate offline.",
      "Live note edit locks ('Editing...') notify teammates in the room and clean up automatically if someone disconnects.",
      "Optimistic UI updates roll back cleanly at the item level on failure without overwriting teammates' concurrent work.",
      "passwordChangedAt checks revoke old JWTs across both HTTP requests and Socket.io handshakes.",
    ],
    diagram: {
      id: "atrio-arch",
      title: "Dual-Channel Persistence & Realtime Sync",
      nodes: [
        {
          id: "client",
          label: "React client",
          role: "React 18 on Vercel",
          description:
            "Vite SPA handling optimistic note and task edits, item-level rollback, and typed Socket.io room listeners.",
          x: 18,
          y: 35,
        },
        {
          id: "rest-api",
          label: "REST API (Express + Zod)",
          role: "Express 5 on Render",
          description:
            "Validates payloads with Zod, checks JWT + passwordChangedAt and room access, and saves writes before emitting updates.",
          x: 50,
          y: 24,
        },
        {
          id: "mongodb",
          label: "MongoDB",
          role: "Mongoose 8",
          description:
            "Stores users, rooms, notes, and tasks, with Mongoose cleanup hooks when the final member leaves a room.",
          x: 82,
          y: 24,
        },
        {
          id: "socketio",
          label: "Socket.io server",
          role: "Presence map & edit locks",
          description:
            "Verifies handshake JWTs, joins room channels, counts multi-tab connections, and broadcasts confirmed updates.",
          x: 50,
          y: 74,
        },
      ],
      edges: [
        { id: "a1", from: "client", to: "rest-api", label: "REST + JWT", step: 0, bidirectional: true, curveOffset: -36 },
        { id: "a2", from: "rest-api", to: "mongodb", label: "durable write", step: 1, bidirectional: true, curveOffset: -74 },
        { id: "a3", from: "rest-api", to: "socketio", label: "post-persist emit", step: 2, curveOffset: 34 },
        { id: "a4", from: "client", to: "socketio", label: "presence & locks", step: 3, bidirectional: true, curveOffset: 38 },
      ],
      flows: [
        "React client <-> REST API (Express + Zod) <-> MongoDB",
        "React client <-> Socket.io server (presence map, edit locks)",
        "REST persistence succeeds first -> Socket.io emits room-scoped updates",
      ],
      textEquivalent:
        "The React client talks with the Express 5 + Zod REST API to save changes in MongoDB, and connects with the Socket.io server for multi-tab presence and live note edit locks. Room broadcasts happen only after MongoDB writes succeed.",
    },
    decisions: [
      {
        title: "Plug-and-play rooms instead of heavy workspace setup",
        detail:
          "Conventional collaboration tools demand heavy onboarding, workspace configuration, and clutter before you can write a single note. I built Atrio to be instant plug-and-play: open a room, drop notes and tasks, and collaborate right away.",
      },
      {
        title: "Fast, reliable sync across every connected device and tab",
        detail:
          "Collaboration breaks down when edits lag or opening two tabs shows false offline flickers. Confirming writes before broadcasting over Socket.io and counting open connections per user keeps every device and tab in fast, accurate sync.",
      },
      {
        title: "Frictionless teamwork with live edit locks and safe recovery",
        detail:
          "Sharing a live board shouldn't mean teammates overwrite each other's sentences. Clear note-editing locks show who is typing, disconnects release locks automatically, and failed saves roll back only that single item without disrupting the room.",
      },
    ],
  },
  {
    slug: "virtual2reality",
    name: "Virtual2Reality",
    badge: "Client Project · Built End-to-End",
    repoSlug: "SumedhGaikwad03/virtual-reality",
    imageUrl: "/previews/virtual2reality.jpg",
    oneLiner:
      "Live property platform (virtual2reality.in) and internal CRM built for Virtual Reality — with lead & visit scheduling, employee roles, VAPID alerts, and SEO pages.",
    tags: ["React 19", "Express 5", "PostgreSQL 17", "Prisma 7", "VAPID Web Push", "SEO SSR"],
    liveUrl: "https://www.virtual2reality.in/",
    githubUrl: "https://github.com/SumedhGaikwad03/virtual-reality",
    hostingSummary: "PWA frontend on Vercel; Express backend on Render.",
    stack: [
      "React 19",
      "Express 5",
      "PostgreSQL 17",
      "Prisma 7",
      "Web Push (VAPID)",
      "Cloudinary",
      "PWA Service Worker",
    ],
    problem:
      "Virtual Reality (a Pune real estate firm) started with a simple landing page and Google Sheets lead tracking — they needed an easy-to-onboard CRM for managing properties, buyer leads, scheduled visits, and team access alongside search-indexable public project pages.",
    points: [
      "Full internal admin CRM designed to be easy to onboard for daily brokerage workflows: managing developers, projects, unit configurations, rental inventory, scheduled property visits, and buyer enquiries.",
      "Built-in employee management and role-based access control (`FOUNDER` vs `EMPLOYEE`) so founders view organization-wide metrics while employees manage their own assigned leads, creators, and scheduled visits alongside shared rental ops.",
      "Deterministic built-in website builder: staff enter a developer, project, unit configurations, highlights, and Cloudinary media once inside the CRM, and publishing deterministically builds the live property URL and structured catalog.",
      "Instant CRM notifications using VAPID Web Push (`web-push` + PWA `sw.js`) minimize lead response delays by alerting the team on new property enquiries, rental leads, and visit updates.",
      "Server-rendered SEO pages (`/projects-in-pune`, `/location/*`, developer and project routes), Schema.org JSON-LD, `sitemap.xml`, and `robots.txt` served by Express through Vercel rewrites, plus Tara (a database-grounded buyer advisor).",
    ],
    diagram: {
      id: "v2r-arch",
      title: "Public Discovery, SEO Rewrites & Role-Based CRM",
      nodes: [
        {
          id: "browser",
          label: "Browser",
          role: "Buyers & CRM team",
          description:
            "Home buyers browsing properties and chatting with Tara, plus Founders and Employees managing leads, visits, rentals, and publishing projects.",
          x: 13,
          y: 30,
        },
        {
          id: "vercel",
          label: "Vercel (SPA and rewrites)",
          role: "PWA + route proxy",
          description:
            "Serves the React 19 PWA app and rewrites /api/*, /sitemap.xml, /robots.txt, and SEO routes to Express on Render via vercel.json.",
          x: 38,
          y: 30,
        },
        {
          id: "express",
          label: "Express on Render",
          role: "API, RBAC & SEO HTML",
          description:
            "Express 5 backend handling public search, Founder/Employee role checks, lead & visit workflows, project publishing, and server-rendered SEO pages.",
          x: 63,
          y: 30,
        },
        {
          id: "prisma",
          label: "Prisma 7",
          role: "@prisma/adapter-pg",
          description:
            "Typed repository layer enforcing publication boundaries, lead ownership vs creator attribution, and visit scheduling rules.",
          x: 87,
          y: 30,
        },
        {
          id: "webpush",
          label: "Web Push",
          role: "VAPID + sw.js alerts",
          description:
            "Delivers instant browser push alerts via VAPID keys to CRM admins on new buyer or rental leads and auto-cleans gone 404/410 subscriptions.",
          x: 38,
          y: 78,
        },
        {
          id: "cloudinary",
          label: "Cloudinary",
          role: "Buffer streaming",
          description:
            "Streams image, video, and document uploads straight from Multer memory buffers without saving to disk.",
          x: 63,
          y: 78,
        },
        {
          id: "postgresql",
          label: "PostgreSQL 17",
          role: "Relational store",
          description:
            "Stores employee accounts, developers, projects, unit configurations, rentals, visits, leads, media, and VAPID push subscriptions.",
          x: 87,
          y: 78,
        },
      ],
      edges: [
        { id: "v1", from: "browser", to: "vercel", label: "HTTPS", step: 0, curveOffset: -80 },
        { id: "v2", from: "vercel", to: "express", label: "rewrites /api & SEO", step: 1, curveOffset: -84 },
        { id: "v3", from: "express", to: "prisma", label: "repos", step: 2, curveOffset: -80 },
        { id: "v4", from: "prisma", to: "postgresql", label: "SQL", step: 3, curveOffset: 28 },
        { id: "v5", from: "express", to: "cloudinary", label: "media stream", step: 4, curveOffset: 28 },
        { id: "v6", from: "express", to: "webpush", label: "VAPID push", step: 5, curveOffset: -30 },
      ],
      flows: [
        "Browser -> Vercel (SPA and rewrites) -> Express on Render (API, RBAC, & SEO pages) -> Prisma -> PostgreSQL",
        "Express on Render -> Cloudinary (memory-buffered media uploads)",
        "Express on Render -> Web Push (VAPID CRM lead and visit alerts)",
      ],
      textEquivalent:
        "Requests hit Vercel, which serves the React 19 PWA and proxies API and SEO routes through vercel.json rewrites to Express on Render. Express enforces Founder and Employee access, renders SEO HTML, and runs lead, visit, rental, and publishing workflows through Prisma and PostgreSQL 17 while streaming media to Cloudinary and sending VAPID Web Push alerts.",
    },
    decisions: [
      {
        title: "Minimizing lead response delays with VAPID push alerts",
        detail:
          "Enquiries sitting inside a spreadsheet wait until someone remembers to refresh it — costing real estate teams hot buyers. Adding VAPID Web Push alerts directly into the CRM notifies subscribed team devices the moment a new enquiry or scheduled visit arrives.",
      },
      {
        title: "A deterministic website publisher inside an easy-to-onboard CRM",
        detail:
          "Manually coding pages for every new residential launch bottlenecked updates. I built an approachable CMS inside the CRM so non-technical staff add a developer, project details, pricing, and media once — and publishing deterministically spins up live project pages.",
      },
      {
        title: "Employee management and role-based access for leads & visits",
        detail:
          "As the team grew, sharing one flat admin account risked mixing up client calls and follow-ups. Adding employee accounts with Founder and Employee roles gives each agent clean visibility into their own leads and scheduled visits while keeping rental operations shared.",
      },
      {
        title: "Server-rendered SEO pages behind Vercel rewrites",
        detail:
          "Property buyers discover listings on Google, where an empty client-rendered SPA falls short. Rewriting crawler routes in vercel.json to Express on Render serves full metadata HTML, Schema.org markup, and sitemaps directly from PostgreSQL while keeping the interactive React app intact.",
      },
    ],
  },
];
