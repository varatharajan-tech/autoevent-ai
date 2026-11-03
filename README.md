# AutoEvent AI (Event Spark)

> Turn a folder of raw event photos into ready-to-post social media content — curated photos, AI-written captions, and cinematic vertical reels — in minutes.

**Live app:** https://autoenvent-ai.lovable.app

---

## The Problem

After every conference, award night, hackathon or summit, organizers face the same bottleneck:

- **Media overload** — hundreds of photos, but only a handful are worth posting.
- **Manual curation** — someone has to scroll through everything and pick the best shots.
- **Writer's block** — captions and hashtags have to be written separately for Instagram, LinkedIn and X.
- **Expensive video editing** — short-form reels need an editor or costly cloud rendering.

By the time content goes out, the event buzz is already gone.

## The Solution

AutoEvent AI automates the whole pipeline:

```text
Upload photos/clips → Vision AI scores every photo → Best shots selected
      → Captions written from what the AI actually sees
      → Cinematic 9:16 reel rendered in the browser → Download & post
```

---

## Features

### Intelligent Media Agent
- Scores each photo with Vision AI on **6 dimensions**: energy, storytelling, people, event relevance, composition and brand value.
- Automatically rejects blurry, duplicate or irrelevant shots, with a reason.
- Picks the top shots with scene variety and shows a Media Intelligence Report.

### Vision-Grounded Content Agent
- Looks at each selected photo before writing (scene, key moment, visible details, mood).
- Writes platform-specific captions and hashtags for **Instagram, LinkedIn and X**.
- Clean post cards show only what matters: image, caption, hashtags, copy/download actions.

### Reel Studio (AI Storytelling Edit)
- Plans a narrative arc before rendering: **Hook** (highest energy) → **Builds** → **Climax** (strongest story) → **Closing brand shot**.
- Varying hold times, zoom bursts, flash cuts, dramatic fades, Ken Burns motion, color grades and beat-paced captions.
- Rendered fully **in the browser** (Canvas + Web Audio + MediaRecorder) — 1080×1920 MP4, zero cloud GPU cost.
- Phone preview mock-up, Reel History and one-click MP4 download.
- Supports both photos and short video clips.

### Security & Platform
- Email/password and Google sign-in.
- Row-level security on every table; private storage with signed, time-limited URLs.
- Owner-scoped file paths, CORS allow-list, open-redirect protection, leaked-password checks.
- MCP server (OAuth 2.1) so AI agents can list events, posts and reels.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | TanStack Start v1 (React 19, SSR, server functions) |
| Build | Vite 7, Bun |
| Styling | Tailwind CSS v4, shadcn/ui, Radix UI |
| Backend | Lovable Cloud (Postgres, Auth, Storage, Edge Functions) |
| AI | Vision AI for photo scoring & scene understanding, Groq Llama 3.3 70B for captions (with fallback) |
| Video | Canvas 2D, Web Audio API, MediaRecorder |
| Hosting | Cloudflare Workers (edge) |

## Project Structure

```text
src/
  routes/                 Pages (landing, auth, dashboard, event detail, MCP)
  components/             ReelStudio, StorageImage/Video, dialogs, UI kit
  lib/
    reelEngine.ts         In-browser cinematic reel renderer
    reelEditPlanner.ts    Narrative arc planner (hook / build / climax / close)
    reelMusic.ts          Beat timing and paced captions
    storage.ts            Signed URL helpers
    mcp/                  MCP tools for AI agents
supabase/
  functions/run-agents/   Media + Content AI agents
  migrations/             Database schema and security policies
```

---

## Getting Started (Local)

**Requirements:** Node.js 20+ or [Bun](https://bun.sh), Git.

```sh
git clone https://github.com/varatharajan-tech/event-spark.git
cd event-spark
bun install        # or: npm install
```

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your-backend-url
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
VITE_SUPABASE_PROJECT_ID=your-project-id
```

Run the dev server:

```sh
bun run dev        # or: npm run dev
```

Open http://localhost:8080.

### Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Start the development server |
| `bun run build` | Production build |
| `bun run preview` | Preview the production build |
| `bun run lint` | Lint the code |
| `bun run format` | Format with Prettier |

---

## Deployment

The project is pre-configured for **Cloudflare Workers** (`wrangler.jsonc`).

1. Push to GitHub.
2. Cloudflare Dashboard → Workers & Pages → Create → Connect to Git.
3. Build command: `bun run build`.
4. Add the three `VITE_SUPABASE_*` environment variables.
5. Deploy.

You can also publish directly from the Lovable editor.

---

## Usage

1. Sign up / sign in.
2. Create an event (name, date, description).
3. Upload event photos and clips.
4. Click **Run AI Agents** — photos are scored and captions generated.
5. Review posts in the **Posts** tab; copy captions or download images.
6. Open **Reel Studio**, turn on **AI storytelling edit**, review the planned structure, generate, preview on phone, and download the MP4.

---

## Roadmap

- Direct publishing & scheduling to Instagram, LinkedIn and X
- Brand kits (fonts, colors, logo watermark)
- Guest photo upload via QR code
- Multi-language captions

## Author

**Varatharajan** — [GitHub](https://github.com/varatharajan-tech)

Built with [Lovable](https://lovable.dev).
