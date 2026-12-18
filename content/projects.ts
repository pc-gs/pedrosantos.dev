import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    slug: "bem-dito",
    title: "bem-dito",
    tagline: "A writing companion that explains the fix.",
    summary:
      "I’m building and using a macOS app that catches small mistakes as I type. It can explain an English correction in Portuguese, right where I’m writing.",
    role: "Creator",
    status: "ongoing",
    period: "2026 — present",
    year: 2026,
    featured: true,
    order: 0,
    tags: ["Writing", "Language learning", "AI"],
    stack: ["Swift", "SwiftUI", "macOS"],
    links: [],
    caseStudy: {
      tldr: "A macOS menu bar app that turns writing corrections into practice.",
      problem: {
        thesis: "Every word is spelled correctly.",
        body: "Take “It depends of the app.” A Portuguese speaker has a good reason to reach for *of*. We say *depende de*. A useful correction shows me where the two languages part ways.",
      },
      approach: {
        thesis: "What can the Mac catch on its own?",
        body: "Local rules catch familiar patterns like *depends of* and suggest *depends on*. For a second opinion on a sentence, bem-dito can send the changed text to an AI provider I choose after I pause typing.",
      },
      outcome: {
        thesis: "A second chance at the same phrase",
        body: "The app can turn recurring mistakes into short review exercises. Fill in the gap in “It depends ___ the app” a few days later and the little underline has done something useful beyond fixing one message.",
      },
    },
  },
  {
    slug: "mira",
    title: "Mira",
    tagline: "Draw on your screen during a call.",
    summary:
      "A drawing layer for live demos, built with Tauri. Mark a detail on screen and keep using the app underneath.",
    role: "Creator",
    status: "ongoing",
    period: "2026 — present",
    year: 2026,
    featured: true,
    order: 1,
    tags: ["Desktop", "Presentations"],
    stack: ["Tauri", "Rust", "React", "TypeScript"],
    links: [
      {
        label: "Source",
        href: "https://github.com/pc-gs/MIRA",
        kind: "source",
      },
    ],
    caseStudy: {
      tldr: "A pen for the few seconds in a screen share when pointing with the cursor isn’t enough.",
      problem: {
        thesis: "How do you circle a detail and click it a second later?",
        body: "I built Mira for live demos. Switching to a whiteboard loses the context, and a screenshot goes stale the moment you click. I wanted to mark the interface while it was still running.",
      },
      approach: {
        thesis: "Give each display its own transparent window.",
        body: "A small React toolbar owns the drawing settings. Rust positions a window over each monitor and relays events to the canvases. On macOS, holding Option in presenter mode lets the overlay take the pointer. Releasing it gives control back to the app.",
      },
      outcome: {
        thesis: "The ink fades as the conversation moves on.",
        body: "You can highlight a line, zoom into small text or leave a temporary trail with the laser pointer. Share the entire display so the audience can see the overlay. The public repository includes instructions for running the macOS version from source.",
      },
    },
  },
  {
    slug: "cordel",
    title: "Cordel",
    tagline: "Turn speech into text at your cursor.",
    summary:
      "A desktop dictation app named after literatura de cordel, a Brazilian tradition of printing stories passed on by voice. Speak a sentence and it appears where you were typing.",
    role: "Creator",
    status: "archived",
    period: "2026",
    year: 2026,
    featured: true,
    order: 2,
    tags: ["Desktop", "Dictation"],
    stack: ["Tauri", "Whisper", "Groq", "Swift"],
    links: [
      {
        label: "Source",
        href: "https://github.com/pc-gs/Cordel",
        kind: "source",
      },
    ],
    caseStudy: {
      tldr: "Start dictating without leaving the app where you’re writing.",
      problem: {
        thesis: "The cursor is already where the words belong.",
        body: "A separate transcription window adds a round trip to every thought. I wanted to go from speaking to editing in the field that already has focus.",
      },
      approach: {
        thesis: "Keep the recording visible at the edge of the screen.",
        body: "I built a version of Cordel with Tauri. The public repository contains the Swift version for macOS. There, Command + Shift + Space starts recording and shows a waveform at the top of the screen. Press it again to transcribe with Whisper through Groq.",
      },
      outcome: {
        thesis: "The transcript lands in the active app.",
        body: "Cordel puts the result on the clipboard and pastes it at the cursor. If you change your mind, Escape discards the recording before it leaves your computer.",
      },
    },
  },
  {
    slug: "100-dias-de-claude-code",
    title: "100 Days of Claude Code",
    tagline: "A bilingual experiment in learning Claude Code.",
    summary:
      "I started a coding challenge with a small experiment for each lesson. I wrote the instructions in English and Portuguese so other developers could try them too.",
    role: "Author",
    status: "archived",
    period: "2026",
    year: 2026,
    featured: false,
    order: 3,
    tags: ["Learning", "AI"],
    stack: ["Markdown", "Claude Code"],
    links: [
      {
        label: "Lessons",
        href: "https://github.com/pc-gs/100-dias-de-claude-code",
        kind: "source",
      },
    ],
    caseStudy: {
      tldr: "A bilingual collection of short, repeatable exercises for learning Claude Code.",
      problem: {
        thesis: "What can I try before the next meeting?",
        body: "It’s easy to spend a few hours watching somebody else use a tool. I wanted a smaller unit of study that ends with a result I can check for myself.",
      },
      approach: {
        thesis: "One idea and a test for it.",
        body: "Each lesson sets out a task, what success looks like and what to try when something breaks. The repository has parallel paths for Portuguese and English readers.",
      },
      outcome: {
        thesis: "Start with the first useful request.",
        body: "I set out to write a hundred exercises. The first takes you from installation to a working request and gives you a way to check the result.",
      },
    },
  },
  {
    slug: "select-script",
    title: "Select Script",
    tagline: "Run package.json scripts in VS Code.",
    summary:
      "A VS Code extension that turns the package.json scripts list into a quick, keyboard-first dropdown — so you stop memorizing and retyping script names.",
    role: "Solo builder",
    status: "shipped",
    period: "Started in 2024",
    year: 2024,
    featured: false,
    order: 4,
    tags: ["Developer Tools", "VS Code", "DX"],
    stack: ["TypeScript", "VS Code Extension API"],
    links: [
      {
        label: "Source",
        href: "https://github.com/pc-gs/select-script",
        kind: "source",
      },
    ],
    caseStudy: {
      tldr: "A one-command VS Code extension that turns npm scripts into a keyboard-first dropdown — so you stop memorizing and retyping them.",
      problem: {
        thesis:
          "Running npm scripts from memory or by scrolling a panel breaks flow — I wanted a command-palette feel.",
        body: "Every React/Next.js project ends up with a dozen scripts — `dev`, `build`, `lint`, `test`, `typecheck`, plus project-specific ones like `db:seed`. The default ways to run them are typing `npm run <name>` from memory or scrolling the scripts panel. Both break flow. I wanted something closer to a command palette: type a few letters, hit enter, done.",
      },
      approach: {
        thesis:
          "One VS Code command, a quick-pick dropdown fed from `package.json`, and zero config — a tool that disappears into your workflow.",
        body: "Built a VS Code extension that registers a single command and opens a quick-pick dropdown populated directly from the workspace's `package.json`. The list is filtered as you type, shows the script name and its full command, and runs it in the integrated terminal on selection.\n\nKept the surface area deliberately tiny — one command, no settings page, no telemetry, no dependencies beyond the extension host. The goal was a tool that disappears into your workflow rather than one you have to manage.",
      },
      outcome: {
        thesis: "Frequently used commands move to the top.",
        body: "Press `Cmd+Shift+1` on macOS, or `Ctrl+Shift+1` on Windows and Linux. Choose a script and the extension runs it in a dedicated terminal. It remembers your most frequent picks, so the list gets shorter in practice.",
      },
      learnings: [
        "Constraint is a feature: one command and zero config made the extension feel instant rather than heavy.",
        "Developer tools earn trust by being boring and predictable — the best DX is the one you stop noticing.",
        "Reading the VS Code quick-pick API closely paid off; the built-in filtering already does most of the work.",
      ],
    },
    highlights: [
      "Single-command, keyboard-first script runner",
      "Zero runtime dependencies, minimal extension footprint",
      "Remembers frequently used scripts",
    ],
  },
  {
    slug: "ai-tree",
    title: "AI Tree",
    tagline: "Explore how AI concepts fit together.",
    summary:
      "A platform for learning and sharing knowledge about AI using interactive visualizations and a branching tree metaphor — concepts split into explorable paths instead of a flat article.",
    role: "Builder",
    status: "archived",
    period: "Started in 2023",
    year: 2023,
    featured: false,
    order: 5,
    tags: ["Learning", "Visualization", "Web App"],
    stack: ["Next.js", "React", "TypeScript", "Supabase"],
    links: [
      {
        label: "Source",
        href: "https://github.com/pc-gs/ai-tree",
        kind: "source",
      },
    ],
    caseStudy: {
      tldr: "A learning platform where AI concepts live on an expandable tree — the structure of the knowledge becomes the interface, not a flat article.",
      problem: {
        thesis:
          "Flat articles and scrubable videos don't map to how concepts actually branch — I wanted the structure to be the interface.",
        body: "Most AI learning material is either a flat long-form article or a video you scrub through. Neither maps well to how concepts actually relate — a topic branches into prerequisites, alternatives, and deeper specializations. I wanted a format where the structure of the knowledge is part of the interface.",
      },
      approach: {
        thesis:
          "A Next.js app where content lives on an expandable tree, backed by Supabase so it grows without redeploying.",
        body: "Built a Next.js app where content lives on a tree you can expand and collapse. Each node is a focused concept with a short explanation and links to children that go deeper or sideways. Supabase backs the content so it can grow over time without redeploying. The interaction model borrows from file explorers and outliners — things developers already know how to navigate.\n\nThe hard part wasn't rendering a tree — it was deciding what deserves to be a node. Too granular and it's overwhelming; too coarse and it's just an article with arrows.",
      },
      outcome: {
        thesis:
          "What happens when a concept belongs on two branches?",
        body: "A tree made the first steps easy to follow. I left one design question open. If two topics share a prerequisite, should both link to the same explanation or should each branch teach it in context?",
      },
      learnings: [
        "Content structure is a UX decision, not just an information-architecture one.",
        "Trees are intuitive to navigate but brittle to author — the authoring experience deserves as much thought as the reading experience.",
        "Supabase is a great fit for content that should evolve without a CMS or redeploy loop.",
      ],
    },
    highlights: [
      "Interactive branching concept tree",
      "Content stored in Supabase, evolves without redeploy",
      "Explored how to handle shared prerequisites",
    ],
  },
  {
    slug: "electron-draw",
    title: "Electron Draw",
    tagline: "A desktop drawing overlay built with Electron.",
    summary:
      "A desktop screen-annotation tool built with Electron — a transparent always-on-top window you can draw on top of any app, useful for demos, recordings, and pair work.",
    role: "Solo builder",
    status: "shipped",
    period: "2022 — 2023",
    year: 2022,
    featured: false,
    order: 6,
    tags: ["Desktop", "Electron", "Utility"],
    stack: ["Electron", "TypeScript", "Canvas"],
    links: [
      {
        label: "Source",
        href: "https://github.com/pc-gs/electron-draw",
        kind: "source",
      },
    ],
    caseStudy: {
      tldr: "A transparent, always-on-top Electron overlay you can draw on top of any app — a lightweight pen for demos, recordings, and pair work.",
      problem: {
        thesis:
          "Gesturing at a screen you can't mark means alt-tabbing to a whiteboard or a heavy recorder — I wanted a pen that floats over everything.",
        body: "When you're recording a tutorial or walking someone through a UI over a call, you end up gesturing at a screen you can't mark. The options are either heavy screen-recorder suites or a separate whiteboard app you have to alt-tab into. I wanted a lightweight pen that floats over everything.",
      },
      approach: {
        thesis:
          "A transparent, click-through Electron canvas with a hotkey toggle between draw mode and pass-through mode.",
        body: "Built an Electron app whose main window is a fully transparent, always-on-top, click-through canvas overlay. Drawing tools render onto an HTML canvas; a hotkey toggles between draw mode (captures input) and pass-through mode (lets you click the app underneath). Packaged for desktop with standard Electron tooling.\n\nThe trickiest piece was the input-routing: a transparent overlay that's clickable when you want to draw but invisible to clicks when you want to use the app behind it. Getting that toggle to feel instant was the whole game.",
      },
      outcome: {
        thesis:
          "A focused utility that does one thing and gets out of the way — the best overlay apps are the ones you forget are running.",
        body: "A focused utility that does one thing — let you draw on top of your screen — and gets out of the way. It taught me that desktop tooling with Electron is accessible if you respect the platform conventions, and that the best overlay apps are the ones you forget are running.",
      },
      learnings: [
        "Transparent + always-on-top + click-through is a powerful combo, but input routing has sharp edges.",
        "Hotkey-driven mode switching is what makes a utility feel professional rather than a toy.",
        "Electron's reputation for heaviness is overstated for single-window utility apps.",
      ],
    },
    highlights: [
      "Transparent, always-on-top canvas overlay",
      "Hotkey toggle between draw and pass-through modes",
      "Cross-platform desktop packaging",
    ],
  },
  {
    slug: "melro-io",
    title: "Melro.io",
    tagline: "Our independent software studio in Belmonte.",
    summary:
      "Amanda and I started Melro.io building software for local businesses. Today we also design, build and run our own products from Belmonte, Portugal.",
    role: "Co-founder & engineer",
    status: "ongoing",
    period: "2023 — present",
    year: 2023,
    featured: true,
    order: 7,
    tags: ["Product studio", "Independent software"],
    stack: ["React", "Next.js", "TypeScript", "Node.js"],
    links: [{ label: "Melro.io", href: "https://melro.io", kind: "live" }],
    caseStudy: {
      tldr: "A two-person studio building software in Portugal’s Beira Interior.",
      problem: {
        thesis: "Which problems are worth coming back to?",
        body: "A local business usually comes to us with a specific task in mind. With our own products, we get to pick a problem and keep working on it after the first release. Amanda leads product and operations. I look after engineering.",
      },
      approach: {
        thesis: "Start with a task we can try ourselves.",
        body: "Take Parallax. Open a busy Jira board after a few days away and it’s hard to tell what moved. Our browser extension compares the board with an earlier snapshot, keeping the data on your device.",
      },
      outcome: {
        thesis: "Some ideas start close to home.",
        body: "With oJOB, we’re working on a way to find someone nearby for a small job like assembling a desk. The first pilot is planned for Covilhã and the Serra da Estrela region.",
      },
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured).sort((a, b) => a.order - b.order);
}

export function getAllProjects(): Project[] {
  return [...projects].sort((a, b) => a.order - b.order);
}
