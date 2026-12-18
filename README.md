# pedrosantos.dev

Pedro Santos’ portfolio and writing, built around an illustrated view of Belmonte, Portugal.
See [PORTFOLIO-2027.md](PORTFOLIO-2027.md) for the artwork, interactions and prototype archive.

## Routes

| URL | Contents |
| --- | --- |
| `/` | Current projects, recent writing and the story behind the site |
| `/#about` | About Pedro and the Email me button |
| `/contact` | The same letter, opened automatically |
| `/work`, `/work/[slug]` | Searchable project archive and case studies |
| `/writing` | Essays and notes, filtered with `filter` and `q` |
| `/blog/[slug]`, `/log/[slug]` | An essay or note, with links to related work |
| `/rss.xml`, `/log/feed.xml` | Essay and note feeds |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt` | Discovery |

The legacy URLs `/projects`, `/blog` and `/log` redirect to their respective archives.
The three design studies and the original HTML experiments are on the local
branch `codex/arquivo-prototipos-2027` (commit `e1652e7`).

## Content

| To change | Edit |
| --- | --- |
| Home copy and introduction | `app/2027/belmonte.tsx` |
| Social links and studio details | `content/profile.ts` |
| Projects and case studies | `content/projects.ts` |
| Notes and essays | Markdown in `content/log/` and `content/blog/` |
| Shared types | `lib/types.ts` |
| Link previews | `lib/metadata.ts` and `lib/og.tsx` |

### Adding a log entry

```md
---
title: "TIL: something I just learned"
description: "One line for the feed, the RSS item and the OG card."
date: "2026-09-16"
tags: ["typescript", "til"]
aiAssisted: true          # discloses AI assistance and shows the prompt
model: "GLM"              # optional, shown in the disclosure
prompt: "The actual prompt that started this entry."
---

Two or three paragraphs. Unfinished is fine — that is the format.
```

Use `draft: true` to keep a draft out of the public archives and production build.
Reading time is computed automatically.

### Adding a co-written essay

```md
---
title: "Post title"
description: "One-line summary."
date: "2026-09-14"
tags: ["meta", "ai"]
coWritten: true            # shows the editing process
process:
  notes: >-
    What I actually knew/believed before drafting.
  prompts:
    - The first prompt.
    - The follow-up that fixed the draft.
  humanEdit: >-
    What I changed by hand: cut, rewrote, fact-checked, reordered.
---
```

The reader in `app/2027/story.tsx` shows the disclosure for assisted entries.

## Getting started

```bash
git clone git@github.com:pc-gs/pedrosantos.dev.git
cd pedrosantos.dev
bun install          # bun is the package manager (see packageManager in package.json)
cp .env.example .env.local
bun dev              # http://localhost:3000
```

### Scripts

| Command | What it does |
| --- | --- |
| `bun dev` | Dev server (Turbopack) |
| `bun run build` | Production build with static content and a dynamic contact endpoint |
| `bun start` | Serve the production build |
| `bun run typecheck` | `tsc --noEmit` |
| `bun run lint` | ESLint (`next/core-web-vitals` + `next/typescript`) |
| `bun format` | Prettier |
| `bun clean` | Drop `.next` and the node cache |

## Environment

Copy `.env.example` to `.env.local` and fill in what you need:

```
RESEND_API_KEY=...            # contact form
RESEND_FROM_EMAIL=...         # verified Resend domain
RESEND_TO_EMAIL=...           # where submissions land

NEXT_PUBLIC_SITE_URL=https://pedrosantos.dev
NEXT_PUBLIC_UMAMI_WEBSITE_ID=  # optional, read at build time
```

Nothing here is required to build: without any of it the site prerenders fully;
only the contact form needs Resend to deliver. The route creates the Resend
client at request time on purpose, so builds never need the key.

### Umami Cloud

The [Umami Cloud dashboard](https://cloud.umami.is/analytics/eu/websites/bd6c0184-27a8-40b0-ac8e-7aab2d78e8c0)
uses the EU region. The public website ID is configured as
`_UMAMI_WEBSITE_ID` in `cloudbuild.yaml`. No API key is needed. To override it, pass
`--substitutions=_UMAMI_WEBSITE_ID=<website-id>` with each Cloud Build submission.
The Docker build passes it to Next.js. Changing the runtime environment alone
won't change pre-rendered pages. A blank ID disables the integration.

Only production builds served on `pedrosantos.dev` or `www.pedrosantos.dev`
load the script. The loader respects Do Not Track and Global Privacy Control.
To [exclude your own visits](https://docs.umami.is/docs/exclude-my-own-visits),
set `localStorage.setItem("umami.disabled", "1")` on the site in each browser.

Page views follow public route changes. Archive searches, filters and fragments
are excluded. Only simple `utm_source`, `utm_medium` and `utm_campaign` labels
are kept. Never put personal details in campaign labels. External referrers
are reduced to their origin.

| Event | When it fires | Properties |
| --- | --- | --- |
| `project_view` | Open a project detail page | `project` |
| `mira_demo_used` | Finish the first pen stroke on a visit to Mira | — |
| `github_repo_click` | Click a link to a repository under `pc-gs` | `repo` |
| `article_end` | The end of an essay or note stays visible in the foreground for 3 seconds, once per visit | `kind`, `slug` |
| `letter_open` | The letter dialog opens, including on `/contact` | — |
| `letter_sent` | The API confirms Resend accepted the message | — |

No letter fields, drawing coordinates or visitor IDs are passed as event data.
Run `bun test tests/analytics.test.js` to check the integration without sending events.

## Deploy — Google Cloud Run

The site ships as a container. `next.config.ts` uses `output: "standalone"`;
the `Dockerfile` builds with bun and runs on `node:20-alpine` as a non-root
user. `cloudbuild.yaml` builds, pushes and deploys in one step.

```bash
# build + push + deploy (project melro-io, region europe-west1)
gcloud builds submit --config cloudbuild.yaml

# or, step by step
gcloud builds submit --tag gcr.io/melro-io/pedrosantos-dev:latest .
gcloud run deploy pedrosantos-dev \
  --image gcr.io/melro-io/pedrosantos-dev:latest \
  --region europe-west1 --allow-unauthenticated
```

Runtime env vars on the service: `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`,
`RESEND_FROM_EMAIL`, `RESEND_TO_EMAIL`. Prefer Secret Manager with
`--set-secrets` over plain env values.

The custom domain is mapped on Cloud Run; DNS points at the Google addresses
(A/AAAA for the apex, CNAME to `ghs.googlehosted.com` for `www`). SSL is
managed automatically. Vercel is no longer part of the stack.

## Checking a release

Run `bun run build`, `bun run typecheck` and `bun run lint`. With `bun start`, check
the canonical URL, Open Graph and Twitter cards on one project and one piece
of writing. Check both RSS links and a missing page. The home page loads the
letter form on demand, while visiting `/contact` opens it automatically.
Submitting a letter with real Resend credentials sends a real email.

## Project structure

- `app/(site)/` contains the public routes.
- `app/2027/` holds shared Belmonte components and styles. Artwork lives in `public/2027/`.
- `components/sections/contact/` contains the letter trigger, dialog and animations.
- `app/api/send-email/` and `lib/letter-server.ts` handle validation and delivery.
- `content/` and `lib/` hold the local content, readers, feeds and metadata.

MIT licensed.
