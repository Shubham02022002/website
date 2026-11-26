import type { Project } from "../types";

export const PROJECTS: Project[] = [
  {
    id: "foretell",
    title: "Foretell",
    stack: "Next.js · Prisma · NeonDB · Auth.js · Zod",
    image: "/foretell.png",
    links: [
      {
        label: "https://foretell-lac.vercel.app ↗",
        href: "https://foretell-lac.vercel.app",
      },
      {
        label: "source ↗",
        href: "https://github.com/shubham02022002/Foretell",
      },
    ],
    points: [
      "Built a full-stack prediction-market exchange with a custom binary order-book engine — price-time priority, partial fills, maker/taker pricing, YES/NO pair minting and merging, escrowed credits and shares, and self-trade prevention.",
      "Implemented the backend with Next.js 16 route handlers, Prisma 7 and PostgreSQL (Neon), Auth.js JWT sessions, Zod validation, bcrypt auth, and row-locked, idempotent order transactions.",
      "Shipped a trading UI with a hand-rolled SVG candlestick/line chart, live order-book ladder, trade tape, limit/market ticket, and five-second polling — no charting, WebSocket, or realtime libraries.",
      "Tracked positions, cost basis, reserved escrow, realized/unrealized P&L, open orders, and an append-only credit ledger, with an admin console for resolving, voiding, and closing markets.",
      "Deployed on Vercel + Neon with Prisma generation in the build, a daily Vercel cron fallback, and a GitHub Actions five-minute scheduler for Hobby deployments.",
    ],
  },
  {
    id: "forge",
    title: "Forge Studio",
    stack: "Next.js · Express · Prisma",
    image: "/forgeStudio.png",
    links: [
      {
        label: "forge-studio-kappa.vercel.app ↗",
        href: "https://forge-studio-kappa.vercel.app",
      },
      {
        label: "source ↗",
        href: "https://github.com/Shubham02022002/forge-studio",
      },
    ],
    points: [
      "Built a full-stack AI app builder: describe an app in a sentence — or speak it — and it clarifies the spec, designs a blueprint, generates a real Vite + React codebase, and runs it live in the browser.",
      "Streamed generation token-by-token over SSE from Groq models (gpt-oss-20b / gpt-oss-120b) plus Whisper for voice input.",
      "Executed the generated project client-side in a WebContainer — a WebAssembly Node.js runtime that boots a real Vite dev server inside the browser tab.",
      "Proxied every browser request through a same-origin catch-all route so session cookies stay first-party across the Vercel and Render deployments.",
      "Engineered the backend with Express 5, Prisma and PostgreSQL (Neon), with Zod validation, bcrypt auth and GitHub OAuth.",
    ],
  },
  {
    id: "paytm",
    title: "Paytm",
    stack: "MERN · JWT · Mongoose",
    image: "/paytm.png",
    links: [
      {
        label: "paytmfintech.vercel.app ↗",
        href: "https://paytmfintech.vercel.app/",
      },
    ],
    points: [
      "Built a full-stack Paytm clone using the MERN stack, handling secure end-to-end digital wallet transactions.",
      "Implemented MongoDB ACID transactions via Mongoose to ensure atomic payment transfers and prevent race conditions.",
      "Engineered secure auth pipelines using JWT for session management and Bcrypt for password hashing.",
      "Deployed frontend on Vercel and backend APIs on Render for continuous integration and delivery.",
      "Developing a cross-platform mobile client in React Native and migrating the codebase to TypeScript.",
    ],
  },
  // {
  //   id: "mirromind",
  //   title: "MirroMind",
  //   stack: "React Native · REST · STT / TTS",
  //   image: "/mirrorMind.png",
  //   links: [],
  //   points: [
  //     "Developing a voice-enabled system to create a context-aware digital replica using historical conversation data.",
  //     "Building a cross-platform mobile app using React Native.",
  //     "Designed and implemented backend services & RESTful APIs for storing and retrieving conversational context.",
  //     "Engineered context persistence and retrieval logic to enable personalized, real-time responses.",
  //     "Integrated speech-to-text and text-to-speech pipelines for seamless voice interaction.",
  //   ],
  // },
  {
    id: "maxHome",
    title: "MaxHome",
    stack: "React · Tailwind · Cloudflare Workers",
    image: "/maxHomeai.png",
    links: [
      {
        label: "maxhome.shubham02.workers.dev ↗",
        href: "https://maxhome.shubham02.workers.dev/",
      },
    ],
    points: [
      "Developed and redesigned a SaaS landing page using React, TypeScript, and Tailwind CSS, focusing on a clean, responsive user interface.",
      "Implemented interactive scribble effects and a dark theme to enhance visual appeal and user experience.",
      "Configured Cloudflare Workers for streamlined deployment and hosting, leveraging its serverless infrastructure for cost-effective delivery.",
    ],
  },
];
