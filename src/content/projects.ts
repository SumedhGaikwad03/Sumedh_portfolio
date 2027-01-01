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
  tradeoff: string;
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
      "Zero-signup one-click demo spins up an isolated demo account funded with $25,000 test margin so visitors can trade live immediately.",
      "A single-threaded in-memory matching engine reads commands cleanly from the Redis 'engine' stream so fills always happen in a predictable order.",
      "The risk manager validates leverage and margin in memory, runs a 1-second liquidation sweeper, and settles hourly funding rates.",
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
        title: "Single-threaded matching loop",
        detail:
          "Reading Redis stream 'engine' sequentially inside apps/engine avoids lock contention and keeps limit and market fills deterministic.",
        tradeoff:
          "One engine process tops out at a single CPU core; scaling further means sharding trading pairs across engine instances.",
      },
      {
        title: "Per-instance Pub/Sub loopback",
        detail:
          "REST handlers wait on a promise keyed by loopbackId UUID so Express can respond synchronously over an async command stream.",
        tradeoff:
          "Needs an in-flight promise map with a 10-second timeout on each gateway instance.",
      },
      {
        title: "PM2 for apps, Docker Compose for infra",
        detail:
          "PostgreSQL 16 and Redis 7 run in Docker Compose bound to localhost, while the Bun app services run under PM2 behind Caddy and Cloudflare Tunnel.",
        tradeoff:
          "Keeps single-VM operations simple with only SSH port 22 exposed, trading off multi-node failover.",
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
      "Simple note apps are usually single-player or poll slowly, while naive WebSocket tracking flickers a teammate offline the moment they close or refresh just one browser tab.",
    points: [
      "One-click demo (/demo) provisions an instant seeded workspace with notes, tasks, and a live simulated teammate (or 2nd browser tab sync) with zero signup.",
      "Migrated the entire codebase from JavaScript to strict TypeScript across the React 18 frontend, Express 5 API, and shared Socket contracts.",
      "Connection-counted presence map (Map<roomId, Map<userId, socketCount>>) keeps users online across multiple open tabs until their last tab closes.",
      "Live note edit locks ('Editing...') notify teammates in the room and clean up automatically if someone disconnects.",
      "Optimistic UI updates roll back cleanly at the item level on failure without overwriting teammates' concurrent work.",
      "passwordChangedAt checks revoke old JWTs across both HTTP requests and Socket.io handshakes.",
      "Covered by 15 Jest suites / 57 tests on the frontend and 2 suites / 8 tests on the backend.",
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
        title: "Persist over REST before broadcasting via Socket.io",
        detail:
          "MongoDB writes finish through validated Express routes before Socket.io shares updates with the room.",
        tradeoff:
          "Adds a slightly longer round-trip for the writer, hidden smoothly behind optimistic UI updates and item-level rollback.",
      },
      {
        title: "In-memory reference-counted presence",
        detail:
          "Tracks open socket counts per (roomId, userId) so closing one tab does not mark a user offline.",
        tradeoff:
          "State lives on a single Render instance; horizontal scaling would need a Redis adapter.",
      },
      {
        title: "Stateless passwordChangedAt revocation",
        detail:
          "Comparing token iat timestamps against user.passwordChangedAt invalidates old sessions across HTTP and sockets without a token blocklist.",
        tradeoff:
          "Requires checking the user record on authenticated API calls and socket handshakes.",
      },
    ],
  },
  {
    slug: "virtual2reality",
    name: "Virtual2Reality",
    repoSlug: "SumedhGaikwad03/virtual-reality",
    imageUrl: "/previews/virtual2reality.jpg",
    oneLiner:
      "Live property platform (virtual2reality.in) and internal CRM built for Virtual Reality — with VAPID Web Push lead alerts, server-rendered SEO routes, Tara property finder, and Cloudinary media.",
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
      "Virtual Reality (a Pune real estate firm) outgrew a static landing page and Google Sheets lead tracker — they needed an internal CRM for projects, rentals, scheduled visits, and leads alongside crawler-indexable public listings.",
    points: [
      "Full internal admin CRM for Virtual Reality managing developers, projects, unit configurations, rentals, scheduled visits, lead ownership, and dashboard insights under bcrypt + HS256 JWT auth, Helmet, and rate limiting.",
      "Real-time CRM notifications using VAPID Web Push (web-push + PWA sw.js) alert subscribed admin devices on new property leads or rental enquiries, pruning expired 404/410 endpoints automatically.",
      "Server-rendered SEO pages (/projects-in-pune, /location/*, developer and project routes), Schema.org JSON-LD, sitemap.xml, and robots.txt built by Express on Render, served through Vercel rewrites with s-maxage / stale-while-revalidate headers and live Vite asset hash extraction.",
      "Includes Tara, a database-grounded property advisor that answers buyer questions strictly from published catalog inventory.",
      "Uses 64-bit BigInt paise integers so Crore and Lakh price calculations stay exact, plus DNS pre-flight private/loopback IP checks guarding the listing importer against SSRF.",
    ],
    diagram: {
      id: "v2r-arch",
      title: "Public Discovery, SEO Rewrites & Admin CRM",
      nodes: [
        {
          id: "browser",
          label: "Browser",
          role: "Buyers & CRM users",
          description:
            "Home buyers browsing listings and chatting with Tara, plus staff managing projects, rentals, visits, and leads in the CRM.",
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
          role: "API & SEO HTML",
          description:
            "Express 5 TypeScript backend handling public search, JWT/Helmet/rate-limited CRM workflows, SSRF-checked imports, and SEO HTML.",
          x: 63,
          y: 30,
        },
        {
          id: "prisma",
          label: "Prisma 7",
          role: "@prisma/adapter-pg",
          description:
            "Typed repository layer enforcing publication guards, rental/visit ownership rules, and BigInt paise pricing conversions.",
          x: 87,
          y: 30,
        },
        {
          id: "webpush",
          label: "Web Push",
          role: "VAPID + sw.js alerts",
          description:
            "Delivers real-time browser push notifications via VAPID keys to CRM admins on new buyer or rental leads and auto-cleans gone 404/410 subscriptions.",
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
            "Stores developers, projects, unit configurations, rentals, visits, leads, media, admins, and VAPID push subscriptions.",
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
        "Browser -> Vercel (SPA and rewrites) -> Express on Render (API and server-rendered SEO pages) -> Prisma -> PostgreSQL",
        "Express on Render -> Cloudinary (memory-buffered media uploads)",
        "Express on Render -> Web Push (VAPID CRM lead and rental notifications)",
      ],
      textEquivalent:
        "Requests hit Vercel, which serves the React 19 PWA and proxies API and SEO routes through vercel.json rewrites to Express on Render. Express renders SEO HTML with live bundle hashes and handles CRM, rental, visit, and buyer workflows through Prisma and PostgreSQL 17, while streaming media to Cloudinary and dispatching VAPID Web Push alerts.",
    },
    decisions: [
      {
        title: "Server-rendered SEO via Vercel rewrites & live asset resolution",
        detail:
          "Crawler routes rewrite via vercel.json to Express on Render with s-maxage and stale-while-revalidate caching, rendering Schema.org metadata HTML and extracting active hashed Vite JS/CSS bundles.",
        tradeoff:
          "SEO HTML relies on the Render backend warm path instead of running inside Vercel Edge functions.",
      },
      {
        title: "Best-effort VAPID Web Push for CRM leads",
        detail:
          "Lead and rental submissions dispatch async VAPID Web Push payloads to subscribed CRM admin devices via PWA sw.js, pruning expired 404/410 subscriptions automatically.",
        tradeoff:
          "Push delivery runs isolated from the lead transaction so browser push errors never block enquiries.",
      },
      {
        title: "DNS pre-flight SSRF checks on listing imports",
        detail:
          "import/scraper.ts resolves DNS and blocks private, loopback, and link-local IP ranges before fetching URLs (with a 2 MB limit and 10s timeout).",
        tradeoff:
          "Adds a quick lookup step before fetching external listing pages.",
      },
      {
        title: "64-bit BigInt pricing in paise",
        detail:
          "Storing Crore and Lakh prices as integer paise in PostgreSQL eliminates floating-point rounding drift.",
        tradeoff:
          "Needs explicit BigInt string conversion across API JSON boundaries.",
      },
    ],
  },
];
