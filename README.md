# prasannawagh.dev

Personal site for **Prasanna Wagh**, full-stack engineer (React · Node.js ·
TypeScript · PostgreSQL).

A short intro, experience, three projects, the stack and how to get in touch.
One page, kept short on purpose.

**Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4.**

## Sections

Hero, Experience, Work, Education, Stack (with the live GitHub line), Contact.

Old anchors (`#toolkit`, `#github`, `#background`) are kept as aliases. The old case study
pages at `/work/[slug]` were removed and redirect to `/#work`.

## Things this site deliberately does not do

Recorded because an earlier version did all of them, and they made the page read
like an agency landing page rather than like a person:

**No bare figures.** Every number sits inside the sentence that says what it
measures. A number with no sentence next to it reads as boasting.

**No architecture diagrams.** They made one client project look like the whole
story. Each project gets a short paragraph instead.

**No slogan headings.** No "the interesting part", no "what I chose, what it
cost", no "building something complicated? let's talk". Section labels say what
the section is.

**No numbered principles.** The dark band of "three things I do on every
project" was the single most generic thing on the page and it is gone.

**No em dashes or en dashes** anywhere in the copy. They are a tell, and commas
and full stops do the same work.

The stack appears once as a list, plus a short comma-separated line per
project.

## Content

Projects are in `lib/work.ts`, roles in `components/Experience.tsx`, the stack
in `components/Toolkit.tsx`. Every figure matches the résumé in `public/`.

**The résumé opens in a new tab** instead of using the `download` attribute.
Phone browsers and the in-app browsers in LinkedIn, WhatsApp and Gmail often
ignore `download` and do nothing. `next.config.ts` serves the PDF inline with a
proper filename, so saving it from the viewer keeps the name.

## The roadmap page

`/roadmap` is a private working page: an interview preparation plan with a tick
box against every topic. Nothing links to it, not the nav, the footer or the
command menu, so you open it by typing the URL. It carries `noindex, nofollow`
so it stays out of search results.

**Three levels: phase, module, topic.** The topic is the unit of work and the
only thing with a tick box. The first version of this page had one tick per
module, with the actual sub-topics crammed into a grey line of prose underneath,
which meant "Async JavaScript" was a single check box covering nine evenings of
work. That is not a tracker. It is now 10 phases, 67 modules and 354 topics, and
the rule for the data file is that any line which cannot be finished in one
sitting belongs split in two.

Every topic label states what you have to be able to **do**, not what the topic
is called. "The event loop" became "Name the event loop phases and what each one
drains"; "Closures" became "Explain a closure, and write one that fixes the loop
variable trap". A bare noun tells you nothing about whether you are finished
with it, which makes it useless against the pass bar.

Module order inside React and Node follows the sequence the plan specifies,
hooks then performance then rendering then SSR, and event loop then middleware
and auth then streams then workers then WebSockets. Context, state, security,
caching and logging follow rather than interrupting those runs.

Using it:

- Modules start collapsed, apart from the first one with work left in it, so
  the page opens as an index rather than a wall of 354 rows.
- The module check box ticks or clears the whole module, and shows a dash when
  it is part done.
- A control bar sticks under the nav with overall progress, a search across
  every topic, an only-what-is-left switch, expand and collapse, and reset.
  Searching auto-expands whatever matches and highlights the match.
- A phase index sits in the left rail on desktop with live per-phase counts; a
  narrow screen gets a jump menu in the control bar instead, and the switches
  move below the bar rather than eating a third of the viewport.

**Two tracks.** A Pareto switch in the control bar flips between 135 topics and
all 354. The Pareto set is chosen against September 2026 interview reports
rather than topic tidiness: the Node event loop in full because it is reported
as the single most-tested concept at every level, useEffect cleanup and fetch
race conditions because React rounds expect those raised unprompted, a debounced
input and a reusable fetch hook because live coding converges on them, indexes
and EXPLAIN and N+1 and isolation rather than normal forms, and Docker plus CI
trimmed to basics rather than dropped. The project deep dive survives almost
intact, being the highest yield block and also the fastest, since it is recall
rather than learning.

It lives as one explicit `CORE` set in `lib/roadmap.ts` rather than 135 flags
scattered through the data, so the whole 80/20 can be read and argued with in
one place. Ticks are shared across both tracks but counted per track: a topic
ticked on Full that is not in the set does not move the Pareto number. Modules
with nothing in the set disappear on the Pareto track, and the DSA target drops
from 100 problems to 50.

Progress lives in `localStorage` under `pw.roadmap.v2`, so it is per browser and
never leaves the machine. The server render is always the empty board and saved
state is applied after mount, so there is no hydration mismatch. Ids that no
longer exist in `lib/roadmap.ts` are dropped on read, so editing the plan cannot
inflate the completed count.

Content is in `lib/roadmap.ts`. Topic ids are `module.slug` and are what gets
stored, so a label can be reworded freely, but changing a slug loses that tick.

## Design system

The visual language is a white sheet in a rounded frame (22px radius, 1360px
max) on a warm grey ground, with a grid-paper hero that fades to white, and
hairline-ruled rows throughout.

| Token | Value | Use |
| --- | --- | --- |
| ground | `#efefed` | page behind the frame |
| ink | `#0d0d0d` | text, dark buttons |
| body | `#444444` | paragraphs (9.7:1) |
| muted | `#6f6f6f` | secondary text (5.0:1) |
| dim | `#a3a3a3` | the light half of headings, big numerals, decoration only |
| line / line-2 | `#e7e7e5` / `#d6d6d3` | rules and borders |
| soft | `#f6f6f4` | notes |
| accent | `#ff2e7e` | the live marker, focus ring, progress bar. Never body text |

**Type.** Inter Tight for everything, JetBrains Mono for labels set in small
tracked capitals. Both are self-hosted from `@fontsource-variable/*`, so there
is no Google Fonts request. Display headings are weight 400 at -0.05em, with
the second half of each heading in weight 300 and the dim grey.

**Recurring pieces.** All are plain CSS classes in `app/globals.css`:

- `.sel`, a word wrapped in a design-tool selection box with four handles, used
  once, on the name.
- `.job`, a two-column row per role: dates, company and title on the left, one
  line of story and three wins on the right.
- `.proj`, a project card with a line drawing on a dotted ground.
- `.edu`, the education block: the gear-to-code drawing, then one card per
  qualification.
- `.reach`, the contact row with a monogram, a line of copy and two buttons.

**Line drawings** (`components/Doodles.tsx`) are hand-written SVG animated with
CSS only, never SMIL, so the reduced-motion rule can stop all of them. Every
path uses `pathLength="100"`, so dash lengths are percentages and nothing is
measured in JS. A path draws itself in when its section scrolls into view
(`.dw`). A single pink dot walks a dashed route on a loop (`.walker`, a 0.01
dash with a round cap). The stamp card fills and empties (`.stamp`), and the
gear turns (`.spin`). They are illustrations, not architecture diagrams.

**Copy.** First person, plain and warm, the way you would say it out loud.
Each role gets one line of story and three wins, each with its figure in bold.
No jargon where a plain word works, and no more than three of anything.

**Motion.** A 12px rise on scroll, the line drawings, a pulsing live dot and a
two pixel progress bar. All of it stops under
`prefers-reduced-motion: reduce`.

The Tailwind token names from the previous design (`ink`, `body`, `muted`,
`faint`, `line`, `brand`, `tint`) are kept and remapped to this palette, so the
roadmap board and command menu follow it without being rewritten.

## Other decisions worth recording

**A command menu** opens on ⌘K or Ctrl+K: jump to a section, open Klino, copy
the email address, open the résumé. It renders through a portal to
`document.body`, because the sticky nav carries `backdrop-filter`, which makes
it a containing block for `position: fixed` descendants. Off the homepage, section
jumps fall back to `/#hash` navigation.

**The GitHub graph is deliberately small.** A contribution count cannot
distinguish a typo fix from a system, so it is one line and a 7px texture strip,
not a feature. The number is still pulled live from
`github-contributions-api.jogruber.de` (revalidated every six hours); if the
fetch fails the section returns `null` rather than rendering an empty grid.

**Durations are computed, not typed.** `lib/duration.ts` derives "1 yr 2 mos"
from the start date, so the page never goes stale.

**Mobile has its own information density**, not just responsive CSS: a real menu
in place of a lone Email link, smaller body copy, tighter
sections and chip rows that wrap instead of squeezing.

## Structure

```
app/
  layout.tsx           metadata, JSON-LD Person schema, the frame
  page.tsx             homepage composition
  roadmap/page.tsx     private prep tracker, noindex
  globals.css          tokens, page components, utilities
components/
  Nav  Masthead  Experience  Work  Education
  Toolkit  Contributions  Contact  Footer  Rich  Doodles
  RoadmapBoard                          (client, localStorage)
  Reveal  ScrollProgress  CommandMenu     (client components, with Nav)
lib/
  work.ts         the three projects
  site.ts         résumé path and email
  roadmap.ts      the prep plan behind /roadmap
  duration.ts     live role durations
public/
  Prasanna-Wagh-Fullstack-Engineer.pdf
```

Everything is a React Server Component except `Nav`, `Reveal`, `ScrollProgress`,
`CommandMenu` and `RoadmapBoard`, so the client bundle stays small. No
analytics, no tracking.

## Local development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Deploying to Vercel

Import the repo at [vercel.com/new](https://vercel.com/new), the Next.js preset
is detected automatically. Security headers are set in `next.config.ts`. Update
the canonical URL (`SITE` in `app/layout.tsx`) once the domain is attached.

## Licence

Inter Tight and JetBrains Mono are under the SIL Open Font License 1.1.
Code is free to borrow; the written content and résumé are not.
