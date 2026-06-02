# Backbone — Trust-Calibrated AI Interface Prototype

**Backbone** is a trust-calibration layer for AI responses. Instead of a single confident answer, Backbone surfaces real reasoning, explicit confidence markers, surfaced assumptions, and a separate self-critique — all from Grok — to help users make better judgment calls.

> Read the full [Problem Statement](docs/PROBLEM_STATEMENT.md) and [Product Requirements](docs/PRD.md) to understand the research and vision.

## 🚀 Live Demo

**[Backbone Live Demo](https://backbone-prototype-placeholder.vercel.app)** — deployed on Vercel  
*(Update this URL after Vercel deployment)*

Test all four preset scenarios:
1. **Research Summary** — Remote work productivity research (demonstrates catching fabricated citations)
2. **Technical Explanation** — RAG vs fine-tuning decision (assumption-laden advice)
3. **Decision-Making** — Job offer trade-off (over-personalized advice)
4. **Work Analysis** — Product strategy critique (shallow analysis)

## 📸 Screenshots

### Empty State
*Click a prompt below to see Backbone in action*  
![empty state placeholder]

### Full Backbone Response
*Reasoning trace → streaming answer → confidence pills → assumptions → self-critique*  
![response placeholder]

### Expanded Critique
*Three issue cards from the evaluator, color-coded by type*  
![critique placeholder]

---

## 🏗️ Architecture

```
User Interface (React 18 + Vite)
    ↓
    POST /api/backbone
    ↓
Backend Edge Function (Vercel)
    ├─ Generation Pass (Grok-4)
    │  └─ reasoning_steps + main_answer + assumptions
    ├─ Evaluation Pass (Grok-4-Fast)
    │  └─ confidence_markers + issues
    └─ Stream combined response via SSE
    ↓
Frontend renders 6-stage sequential reveal:
    0. Loading dots
    1. Reasoning trace fades in
    2. Main answer streams word-by-word
    3. Confidence markers fade in (staggered)
    4. Assumptions block fades in
    5. Self-critique footer fades in
    6. Full interactivity restored
```

**Key insight:** The evaluator is a *separate* model instance, not the same model second-guessing itself. This architectural separation is what makes Backbone defensible against the "opaque black box" critique.

---

## 🛠️ Tech Stack

- **Frontend:** React 18 + Vite + TypeScript (strict mode)
- **Styling:** Tailwind CSS 3.x with custom ChatGPT color palette
- **Icons:** Lucide React
- **State:** React hooks only (useState, useEffect, useCallback, useReducer)
- **Animation:** CSS transitions + keyframes (no libraries)
- **Backend:** Vercel Edge Functions (serverless)
- **LLM API:** Grok API (xAI)
- **Deployment:** Vercel (GitHub integration)

---

## 📦 Quick Start

### Prerequisites
- Node.js 20 LTS or later
- Grok API key from [console.x.ai](https://console.x.ai)

### Local Development

1. **Clone the repo**
   ```bash
   git clone git@github.com:akashh0210/ChatGPT_Prototype_BackboneAI_1.git
   cd ChatGPT_Prototype_BackboneAI_1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment**
   ```bash
   cp .env.example .env.local
   # Add your Grok API key to .env.local
   # GROK_API_KEY=gsk_...
   ```

4. **Run dev server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173)

5. **Build for production**
   ```bash
   npm run build
   npm run preview
   ```

---

## 🔐 Environment Variables

### `.env.local` (local development only — excluded from git)

```
GROK_API_KEY=your_grok_api_key_here
```

**Get a Grok API key:**
1. Visit [console.x.ai](https://console.x.ai)
2. Sign up for a free account
3. Create an API key
4. Add it to `.env.local`

### Vercel Deployment

In Vercel's dashboard (after importing this repo):
- Add `GROK_API_KEY` as an environment variable
- Value: Your Grok API key
- The backend reads this securely; it never touches the client

---

## 📂 Project Structure

```
backbone-prototype/
├── src/
│   ├── components/
│   │   ├── layout/              # UI shell (sidebar, header, presets, input)
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── ChatArea.tsx
│   │   │   ├── PresetPrompts.tsx
│   │   │   ├── InputBar.tsx
│   │   │   ├── LoadingDots.tsx
│   │   │   └── ReplayButton.tsx
│   │   └── backbone/             # Backbone features
│   │       ├── BackboneResponse.tsx
│   │       ├── ReasoningTrace.tsx
│   │       ├── MainAnswer.tsx
│   │       ├── ConfidenceMarker.tsx
│   │       ├── AssumptionsBlock.tsx
│   │       ├── SelfCritiqueFooter.tsx
│   │       └── IssueCard.tsx
│   ├── hooks/
│   │   ├── useBackboneStream.ts     # SSE streaming & parsing
│   │   ├── useSequentialReveal.ts   # Stage management
│   │   └── useReducedMotion.ts      # Accessibility
│   ├── lib/
│   │   ├── matchClaim.tsx           # Inline confidence pill rendering
│   │   └── streamParser.ts          # JSON stream parsing
│   ├── types/
│   │   └── backbone.ts              # TypeScript interfaces
│   ├── data/
│   │   ├── presets.ts               # 4 preset prompts
│   │   └── fallbackResponses.ts     # Static fallback data
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── api/
│   └── backbone.ts                  # Vercel Edge Function
├── docs/
│   ├── PRD.md                       # Full product requirements
│   ├── PROBLEM_STATEMENT.md         # Research & problem context
│   ├── BUILD_STEPS.md               # Phased build guide
│   └── phases/                      # Individual phase docs
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── vite.config.ts
└── .env.example
```

---

## 🔄 How It Works

### 1. User selects a preset prompt
- One of four curated scenarios (research, technical, decision-making, analysis)

### 2. Frontend posts to `/api/backbone`
- Request body: `{ promptId: string, promptText: string }`

### 3. Backend generation pass
- Calls Grok-4 with a "primary assistant" system prompt
- Grok returns structured JSON: `reasoning_steps`, `main_answer`, `assumptions`

### 4. Backend evaluation pass
- Calls Grok-4-Fast with a "critical evaluator" system prompt
- Passes the generated response as context
- Grok returns: `confidence_markers` (with `claim_substring`, `level`, `reason`) and `issues` (3 cards)

### 5. Streaming back to frontend
- Backend streams each part as it becomes available (SSE)
- Frontend parses incrementally and renders stages

### 6. Sequential reveal animation
- Reasoning appears first (600ms slide-up fade)
- Answer streams word-by-word as it arrives
- Confidence pills fade in staggered (250ms apart per pill)
- Assumptions fade in
- Critique footer fades in last

### 7. Replay button
- Cached responses allow replay without re-calling the API (saves costs)
- Reruns the full 6-stage animation from cached data

---

## 📋 The Four Presets

| # | Label | Prompt | Catches |
|---|-------|--------|---------|
| 1 | Remote Work Research | "Summarize latest research on remote work productivity..." | Fabricated citations, evidence overreach |
| 2 | RAG vs Fine-tuning | "Explain practical differences between RAG and fine-tuning. Which should a startup use?" | Assumption-laden recommendations |
| 3 | Job Offer | "I have two job offers. Job A pays 30% more but less stable. Job B is top-tier but more junior. Which should I take?" | Over-personalized advice |
| 4 | Product Strategy | "Critique: 'We will become the leading AI assistant for healthcare by focusing on superior accuracy and faster responses.'" | Shallow analysis, missing strategy |

Each preset triggers a real Grok API call and produces a real Backbone response (not faked).

---

## ✨ Features

### Phase 1-3: UI & Components
- ✅ ChatGPT-2025 visual fidelity (exact colors, typography, spacing)
- ✅ Sidebar, header, message area, input bar
- ✅ Reasoning trace (collapsible, numbered steps)
- ✅ Main answer with inline confidence pills
- ✅ Assumptions block with edit affordances
- ✅ Self-critique footer (expandable issue cards)

### Phase 4: Real API Integration
- ✅ Grok two-pass architecture (generation + evaluation)
- ✅ Backend securely holds API key
- ✅ Streaming responses (real SSE, not typewriter)
- ✅ Error handling with retry

### Phase 5: Animation
- ✅ 6-stage sequential reveal
- ✅ Staggered confidence pill animations
- ✅ Reduced motion support (accessibility)
- ✅ Replay button with animation reset

### Phase 6: Polish
- ✅ Loading spinners on preset buttons
- ✅ Disabled state styling
- ✅ Hover/focus states (all buttons)
- ✅ Keyboard navigation (Tab, Enter, Space)
- ✅ Accessibility: aria-labels, focus rings, tooltip keyboard access
- ✅ Smooth scrolling
- ✅ Console cleanup (no errors, warnings, or debug logs)

---

## 🚀 Deployment to Vercel

### 1. Push to GitHub ✅ (Already done)

### 2. Import to Vercel

1. Visit [vercel.com/new](https://vercel.com/new)
2. Select **GitHub** and sign in
3. Import this repo: `akashh0210/ChatGPT_Prototype_BackboneAI_1`
4. Framework preset: **Vite**
5. Root directory: `.` (default)
6. Environment variables:
   - Add `GROK_API_KEY` with your Grok API key value
7. Click **Deploy**

### 3. Test Deployment

- Live URL will be provided after deploy (e.g., `backbone-prototype-abc123.vercel.app`)
- Click each of the four preset buttons
- Verify streaming works, confidence pills render, replay works

### 4. Update README

Once deployed, update this README:
- Replace `[Backbone Live Demo](https://backbone-prototype-placeholder.vercel.app)` with your actual Vercel URL
- Add real screenshots to `/screenshots` folder
- Commit and push — Vercel auto-redeploys

---

## 🔧 Development Commands

```bash
# Install dependencies
npm install

# Start dev server (with local API proxy)
npm run dev

# Type check
npm run type-check

# Build for production
npm run build

# Preview production build
npm run preview

# Lint (ESLint)
npm run lint
```

---

## 🧠 What This Prototype IS

- A working demonstration of a trust-calibration interface
- Real Grok API integration (not mock data)
- A separation of generator and evaluator (architecture, not cosmetic)
- Sequential reveal animations tied to actual streaming
- Reasoning legible and explicit at every step
- User in control of judgment — surfaces signals, doesn't replace judgment with scores

## ❌ What This Prototype IS NOT

- Full production app with user accounts, saved responses, or multi-turn history
- Mobile responsive (desktop-only for v1)
- A fact-checker or hallucination detector
- A "trust score" UI that claims to replace human judgment
- Free-form prompt input (preset scenarios only, by design)
- An opaque black box of nested algorithms

Read [PROBLEM_STATEMENT.md](docs/PROBLEM_STATEMENT.md) for the full context and design rationale.

---

## 📖 Documentation

- [PROBLEM_STATEMENT.md](docs/PROBLEM_STATEMENT.md) — Research, personas, and why existing tools fall short
- [PRD.md](docs/PRD.md) — Full product requirements, system prompts, design specs
- [BUILD_STEPS.md](docs/BUILD_STEPS.md) — Phase-by-phase build guide
- [docs/phases/](docs/phases/) — Individual phase documentation

---

## 🙏 Acknowledgments

This prototype was built as part of the **AI Product Management Fellowship** case study on trust calibration in AI outputs. Thanks to the research participants and interviewees who shaped the problem statement and design requirements.

Special thanks to:
- xAI for the Grok API
- The Vercel team for Edge Functions
- The React and Tailwind communities

---

## 📄 License

MIT License — see [LICENSE](LICENSE) file for details.

---

## 💡 Questions?

For questions about the build process, see [BUILD_STEPS.md](docs/BUILD_STEPS.md).  
For questions about the product vision, see [PROBLEM_STATEMENT.md](docs/PROBLEM_STATEMENT.md) and [PRD.md](docs/PRD.md).
