from pathlib import Path

readme = r'''<div align="center">

  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:080D1A,50:075985,100:7C3AED&height=230&section=header&text=AutoEvent%20AI&fontSize=58&fontColor=FFFFFF&fontAlignY=38&desc=From%20Event%20Memories%20to%20Social%20Stories&descAlignY=60&descSize=18&animation=fadeIn" alt="AutoEvent AI banner" width="100%" />

  <h3>Turn event media into curated photos, social-ready captions, and cinematic vertical reels.</h3>

  <p>
    <a href="https://github.com/varatharajan-tech/autoevent-ai">
      <img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github" alt="GitHub repository" />
    </a>
    <a href="https://drive.google.com/file/d/1jjJFy5aZmqX8_yyuCt5IfvbxlXSCf_as/view?usp=sharing">
      <img src="https://img.shields.io/badge/Watch-Demo%20Video-EA4335?style=for-the-badge&logo=google-drive&logoColor=white" alt="Demo video" />
    </a>
    <a href="https://drive.google.com/file/d/1_HEy35mJbSiPLWdQNwp7quPo786dz6F1/view?usp=sharing">
      <img src="https://img.shields.io/badge/View-Pitch%20Deck-4285F4?style=for-the-badge&logo=googledrive&logoColor=white" alt="Pitch deck" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=111827" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-Enabled-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/TanStack-Start-FF4154?style=flat-square&logo=tanstack&logoColor=white" alt="TanStack Start" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/AI-Agents-8B5CF6?style=flat-square" alt="AI agents" />
    <img src="https://img.shields.io/badge/Video-Rendering-EC4899?style=flat-square" alt="Video rendering" />
  </p>

  <p>
    <a href="https://autoenvent-ai.lovable.app"><strong>Live Application</strong></a>
    ·
    <a href="https://github.com/varatharajan-tech/autoevent-ai"><strong>Source Code</strong></a>
    ·
    <a href="https://drive.google.com/file/d/1jjJFy5aZmqX8_yyuCt5IfvbxlXSCf_as/view?usp=sharing"><strong>Product Demo</strong></a>
    ·
    <a href="https://drive.google.com/file/d/1_HEy35mJbSiPLWdQNwp7quPo786dz6F1/view?usp=sharing"><strong>Pitch Deck</strong></a>
  </p>

</div>

---

## ✨ Overview

**AutoEvent AI (Event Spark)** is an AI-powered event media workflow that helps organisers turn large folders of event photos and short video clips into social-ready content.

Instead of manually reviewing hundreds of files, writing separate captions, and editing short-form videos, organisers can use AutoEvent AI to:

- Evaluate and shortlist event photos with Vision AI.
- Generate captions and hashtags grounded in the selected images.
- Plan and render cinematic vertical reels.
- Review, download, and prepare content for social media publishing.

> **The idea:** Help event teams move from raw event media to publishable content while the event is still fresh.

## 🎬 Product Demo

See the application workflow in action:

<div align="center">

  <a href="https://drive.google.com/file/d/1jjJFy5aZmqX8_yyuCt5IfvbxlXSCf_as/view?usp=sharing">
    <img src="https://img.shields.io/badge/▶%20Watch%20AutoEvent%20AI%20Demo-Open%20in%20Google%20Drive-1F6FEB?style=for-the-badge&logo=google-drive&logoColor=white" alt="Watch AutoEvent AI demo" />
  </a>

  <br />

  <a href="https://drive.google.com/file/d/1_HEy35mJbSiPLWdQNwp7quPo786dz6F1/view?usp=sharing">
    <img src="https://img.shields.io/badge/📊%20Explore%20the%20Pitch%20Deck-Open%20Presentation-7C3AED?style=for-the-badge" alt="Open AutoEvent AI pitch deck" />
  </a>

</div>

## 🚩 The Problem

After a conference, award night, hackathon, summit, or other event, organisers often face the same content-production bottleneck:

| Challenge | What happens |
|---|---|
| Media overload | Hundreds of photos are captured, but only a small selection is suitable for publishing. |
| Manual curation | Someone has to review the media and choose the strongest moments. |
| Caption-writing effort | Captions and hashtags must be prepared separately for platforms such as Instagram, LinkedIn, and X. |
| Video-editing overhead | Creating short-form event reels can require dedicated editing time or external rendering services. |
| Delayed publishing | Content may be posted after the excitement and attention around the event have faded. |

## 💡 The Solution

AutoEvent AI brings media curation, content generation, and reel creation into one workflow.

```text
Upload event photos and clips
            │
            ▼
   Vision AI media analysis
            │
            ▼
  Intelligent photo selection
            │
            ▼
 Image-grounded captions and hashtags
            │
            ▼
  AI-assisted reel story planning
            │
            ▼
 Browser-based vertical video rendering
            │
            ▼
       Review and download
```

## 🚀 Core Features

### 1. Intelligent Media Agent

Automatically evaluates event photos and helps identify the most useful shots.

- Scores photos across six dimensions:
  - Energy
  - Storytelling
  - People
  - Event relevance
  - Composition
  - Brand value
- Identifies and rejects blurry, duplicate, or irrelevant shots, with a reason.
- Selects top photos while considering scene variety.
- Presents a **Media Intelligence Report** to help users review the selection.

### 2. Vision-Grounded Content Agent

Generates social content based on what is actually visible in each selected image.

- Analyses the scene, key moment, visible details, and mood.
- Creates platform-specific captions and hashtags for:
  - Instagram
  - LinkedIn
  - X
- Presents clean post cards with the image, caption, and hashtags.
- Supports copy and download actions for generated content.

### 3. Reel Studio — AI Storytelling Edit

Turns selected event media into a cinematic vertical reel.

**Story structure**

```text
HOOK → BUILD → CLIMAX → CLOSING
```

- Plans a narrative arc before rendering.
- Uses varying hold times, zoom bursts, flash cuts, and dramatic fades.
- Supports Ken Burns-style motion, colour grading, and beat-paced captions.
- Supports photos and short video clips.
- Provides a phone-style preview and Reel History.
- Supports one-click MP4 download.

**Browser-based rendering**

The reel is rendered in the browser using:

- Canvas 2D
- Web Audio API
- MediaRecorder

The configured output is **1080 × 1920 MP4 (9:16)**. Rendering in the browser avoids the need for a cloud GPU rendering pipeline for this workflow.

### 4. Security and Platform

The application includes the following security and platform capabilities, as documented in the project:

- Email/password and Google sign-in.
- Row-level security policies on database tables.
- Private storage with signed, time-limited URLs.
- Owner-scoped file paths.
- CORS allow-list.
- Open-redirect protection.
- Leaked-password checks.
- MCP server using OAuth 2.1, allowing compatible AI agents to access event, post, and reel information through the available tools.

---

## 🧭 Application Workflow

```mermaid
flowchart TD
    A["Create an event"] --> B["Upload event photos and clips"]
    B --> C["Run AI Agents"]
    C --> D["Intelligent Media Agent"]
    D --> E["Review selected photos"]
    E --> F["Vision-Grounded Content Agent"]
    F --> G["Review captions and hashtags"]
    G --> H["Open Reel Studio"]
    H --> I["Plan story structure"]
    I --> J["Render vertical reel in browser"]
    J --> K["Preview and download MP4"]
    G --> L["Copy captions / Download images"]
```

## 🏗️ System Architecture

The following high-level view reflects the technologies and responsibilities described in the project documentation.

```mermaid
flowchart TB
    U["User / Event Organiser"]

    subgraph APP["AutoEvent AI Application"]
        UI["TanStack Start · React 19 UI"]
        AGENT["AI Agent Workflows"]
        REEL["Reel Studio"]
        MCP["MCP Server · OAuth 2.1"]
    end

    subgraph CLOUD["Lovable Cloud"]
        AUTH["Authentication"]
        DB[("PostgreSQL")]
        STORAGE[("Private Storage")]
        EDGE["Edge Functions"]
    end

    subgraph AI["AI Services"]
        VISION["Vision AI"]
        GROQ["Groq · Llama 3.3 70B"]
    end

    subgraph BROWSER["Browser Media APIs"]
        CANVAS["Canvas 2D"]
        AUDIO["Web Audio API"]
        RECORDER["MediaRecorder"]
    end

    HOST["Cloudflare Workers"]

    U --> UI
    UI --> AUTH
    UI --> DB
    UI --> STORAGE
    UI --> AGENT
    AGENT --> EDGE
    EDGE --> VISION
    EDGE --> GROQ
    UI --> REEL
    REEL --> CANVAS
    REEL --> AUDIO
    REEL --> RECORDER
    UI --> MCP
    UI --> HOST
```

> This is a conceptual component diagram, not a network topology. Refer to the source code and deployment configuration for implementation-level details.

## 🧰 Technology Stack

| Layer | Technology |
|---|---|
| Application framework | TanStack Start v1 |
| UI library | React 19 |
| Rendering / server-side support | SSR and server functions |
| Build tooling | Vite 7 |
| Runtime / package manager | Bun |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI components | shadcn/ui, Radix UI |
| Backend platform | Lovable Cloud |
| Database | PostgreSQL |
| Authentication | Lovable Cloud Auth |
| File storage | Lovable Cloud Storage |
| Server-side workflows | Edge Functions |
| Vision processing | Vision AI |
| Caption generation | Groq — Llama 3.3 70B, with fallback |
| Video rendering | Canvas 2D, Web Audio API, MediaRecorder |
| Hosting / edge deployment | Cloudflare Workers |
| AI-agent interoperability | MCP with OAuth 2.1 |

## 📁 Project Structure

The following is the project structure described in the current project documentation. Check the repository for the latest complete tree.

```text
autoevent-ai/
├── src/
│   ├── routes/
│   │   ├── landing and authentication pages
│   │   ├── dashboard and event detail pages
│   │   └── MCP routes
│   ├── components/
│   │   ├── ReelStudio
│   │   ├── StorageImage / StorageVideo
│   │   ├── dialogs
│   │   └── UI components
│   └── lib/
│       ├── reelEngine.ts
│       ├── reelEditPlanner.ts
│       ├── reelMusic.ts
│       ├── storage.ts
│       └── mcp/
├── supabase/
│   ├── functions/
│   │   └── run-agents/
│   └── migrations/
├── wrangler.jsonc
└── README.md
```

### Key implementation modules

| File / Directory | Responsibility |
|---|---|
| `src/lib/reelEngine.ts` | In-browser cinematic reel renderer |
| `src/lib/reelEditPlanner.ts` | Narrative structure planning: hook, build, climax, and close |
| `src/lib/reelMusic.ts` | Beat timing and paced captions |
| `src/lib/storage.ts` | Signed URL helper functions |
| `src/lib/mcp/` | MCP tools for AI agents |
| `supabase/functions/run-agents/` | Media and content AI agent workflows |
| `supabase/migrations/` | Database schema and security policies |

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed:

- [Git](https://git-scm.com/)
- [Node.js 20+](https://nodejs.org/) or [Bun](https://bun.sh/)

### 1. Clone the repository

```bash
git clone https://github.com/varatharajan-tech/autoevent-ai.git
cd autoevent-ai
```

### 2. Install dependencies

Using Bun:

```bash
bun install
```

Or using npm:

```bash
npm install
```

Use the package manager and lockfile configured in the repository when possible.

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your-backend-url
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
VITE_SUPABASE_PROJECT_ID=your-project-id
```

Replace the placeholder values with the corresponding values from your configured backend project.

**Security note:** Never commit real credentials, service-role keys, private API keys, or tokens to Git. Keep local environment files out of version control.

### 4. Start the development server

Using Bun:

```bash
bun run dev
```

Or using npm:

```bash
npm run dev
```

Open the local URL printed by the development server. The current project documentation lists:

```text
http://localhost:8080
```

If the configured port changes, use the URL shown in your terminal.

---

## 📜 Available Scripts

The following commands are documented for the project. Confirm the current `package.json` before relying on them if scripts have changed.

| Command | Description |
|---|---|
| `bun run dev` | Start the development server |
| `bun run build` | Create a production build |
| `bun run preview` | Preview the production build |
| `bun run lint` | Run lint checks |
| `bun run format` | Format code with Prettier |

For npm, use the equivalent `npm run <script>` command where supported by the project configuration.

## ☁️ Deployment

The project documentation describes a Cloudflare Workers deployment configuration through `wrangler.jsonc`.

### Cloudflare deployment outline

1. Push the project to GitHub.
2. Open the Cloudflare Dashboard.
3. Navigate to **Workers & Pages**.
4. Create a project and connect the Git repository.
5. Configure the build command:

   ```bash
   bun run build
   ```

6. Add the required `VITE_SUPABASE_*` environment variables in the deployment configuration.
7. Deploy the application.

The project can also be published through the Lovable editor, as described in the existing documentation.

> Deployment settings and environment-variable requirements can vary by platform. Check the current Cloudflare and Lovable project configuration before deploying.

## 🧑‍💻 How to Use

1. Open the application and sign up or sign in.
2. Create an event with its name, date, and description.
3. Upload event photos and short video clips.
4. Select **Run AI Agents** to start media scoring and content generation.
5. Review the selected media and generated content in the Posts tab.
6. Copy captions or download images.
7. Open **Reel Studio**.
8. Enable the AI storytelling edit and review the planned structure.
9. Generate the reel and preview it in the phone-style preview.
10. Download the generated MP4.

## 🔐 Security Notes

The project documentation identifies several security controls:

- Row-level security on database tables.
- Private storage and signed, time-limited URLs.
- Owner-scoped file paths.
- CORS allow-list.
- Open-redirect protection.
- Leaked-password checks.
- OAuth 2.1 for the MCP server.

For self-hosting or contributing, review the database policies, authentication configuration, storage rules, and environment-variable handling in the source code.

## 🗺️ Roadmap

The following items are listed as planned enhancements in the current project documentation. Their implementation status may change.

- [ ] Direct publishing and scheduling for Instagram, LinkedIn, and X.
- [ ] Brand kits with fonts, colours, and logo watermarking.
- [ ] Guest photo uploads through QR codes.
- [ ] Multi-language caption generation.

## 🤝 Contributing

Contributions, suggestions, and bug reports are welcome.

A typical contribution workflow:

1. Fork the repository.
2. Create a feature branch.
3. Make and test your changes.
4. Commit with a clear message.
5. Open a pull request describing the changes.

```bash
git checkout -b feature/your-feature-name
git add .
git commit -m "feat: describe your change"
git push origin feature/your-feature-name
```

## 👨‍💻 Author

**Varatharajan K**

AI / Full-Stack Developer

<p>
  <a href="https://github.com/varatharajan-tech">
    <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
  </a>
  <a href="https://linkedin.com/in/varatharajan-k/">
    <img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
  <a href="https://varatharajan-tech.vercel.app">
    <img src="https://img.shields.io/badge/Portfolio-7C3AED?style=for-the-badge&logo=vercel&logoColor=white" alt="Portfolio" />
  </a>
</p>

## ⭐ Support

If you find AutoEvent AI interesting, consider giving the repository a star and sharing your feedback.

<div align="center">

  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:7C3AED,50:075985,100:080D1A&height=130&section=footer" alt="AutoEvent AI footer" width="100%" />

  **AutoEvent AI — From Event Memories to Social Stories.**

  <sub>Built with AI, creativity, and a focus on making event content workflows easier.</sub>

</div>
'''

path = Path("/mnt/data/README.md")
path.write_text(readme, encoding="utf-8")
print(f"Created {path} ({len(readme):,} characters, {len(readme.splitlines()):,} lines)")
