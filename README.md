# prasannawagh.dev

Personal site for **Prasanna Wagh**, full-stack engineer (React · Node.js ·
TypeScript · PostgreSQL).

A short intro, where the work happened, the work itself, how I got here, the
stack, and how to get in touch. Each of the two main projects has a page
explaining how the system is put together.

**Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4.**

## Sections

Hero, stack strip, a dark band with the current project in brief, Experience,
Work, Path, Stack (with the live GitHub line), Contact.

Old anchors (`#toolkit`, `#github`, `#background`) are kept as aliases so
links shared before the redesign still land on the right section.

Each featured project also has a page at `/work/[slug]`: the problem, what was
built, the surfaces, the decisions behind it, the outcome, and what was left out
on purpose.

## Things this site deliberately does not do

Recorded because an earlier version did all of them, and they made the page read
like an agency landing page rather than like a person:

**No bare figures.** The dark band does show four numbers, because the layout
calls for it, but each one carries the sentence that says what it measures, and
every one also appears inside the experience bullet it came from. A number with
no sentence next to it reads as boasting.

**No slogan headings.** No "the interesting part", no "what I chose, what it
cost", no "building something complicated? let's talk". Section labels say what
the section is.

**No numbered principles.** The dark band of "three things I do on every
project" was the single most generic thing on the page and it is gone.

**No em dashes or en dashes** anywhere in the copy. They are a tell, and commas
and full stops do the same work.

**No ownership chip clouds.** What was owned is stated once, in a sentence, on
the case study.

The stack appears once as a toolkit, plus a short comma-separated line per
project. It used to appear three times, in a grid of forty brand marks.

## Content lives in one file

`lib/work.ts` is the single source of truth for the work section and every case
study page. Editing a project there updates the card, the case study, the
command menu target and the static route.

### Adding a real screenshot

The project cards and case-study headers currently show a **system diagram**
because both main projects are client codebases with no public UI. A
screenshot takes priority the moment one exists:

```ts
// lib/work.ts
shot: "/work/tour-booking.png",
shotAlt: "Customer booking flow, availability step",
```

Drop the file in `public/work/`. `components/ProjectVisual.tsx` prefers `shot`
and falls back to the diagram, so nothing else needs to change.

### The diagrams

`components/Diagram.tsx` draws them by hand in SVG, no library, no rendered
image. They show the real request path (four surfaces → one API → Postgres,
Redis, BullMQ → workers) rather than decoration. Below 620px they scroll
horizontally instead of scaling, because a 940-wide viewBox squeezed onto a
phone puts the labels under 7px.

## The roadmap page

`/roadmap` is a private working page: an interview preparation plan with a tick
box against every topic. It is linked from the footer and from nowhere else, is
absent from the nav and the command menu, and carries `noindex, nofollow` so it
stays out of search results.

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

## Technology icons

Brand marks are generated from the [Simple Icons](https://simpleicons.org)
package (CC0) into `lib/icons.ts`, never hand-drawn. Regenerate with:

```bash
node scripts/gen-icons.mjs
```

A tool with no official mark (BullMQ) renders as a plain text label rather than
an invented logo.

## Design system

The visual language is a white sheet in a rounded frame (22px radius, 1360px
max) on a warm grey ground, with a grid-paper hero that fades to white, a dark
band with a dot pattern, and hairline-ruled rows throughout.

| Token | Value | Use |
| --- | --- | --- |
| ground | `#efefed` | page behind the frame |
| ink | `#0d0d0d` | text, dark buttons, the band |
| body | `#444444` | paragraphs (9.7:1) |
| muted | `#6f6f6f` | secondary text (5.0:1) |
| dim | `#a3a3a3` | the light half of headings, big numerals, decoration only |
| line / line-2 | `#e7e7e5` / `#d6d6d3` | rules and borders |
| soft | `#f6f6f4` | "the hard part" boxes, notes, dotted thumbnails |
| accent | `#ff2e7e` | the live marker, focus ring, progress bar. Never body text |

**Type.** Inter Tight for everything, JetBrains Mono for labels set in small
tracked capitals. Both are self-hosted from `@fontsource-variable/*`, so there
is no Google Fonts request. Display headings are weight 400 at -0.05em, with
the second half of each heading in weight 300 and the dim grey.

**Recurring pieces.** All are plain CSS classes in `app/globals.css`:

- `.sel`, a word wrapped in a design-tool selection box with four handles, used
  once, on the name.
- `.feat`, a two-column row: big dim numeral, mono label, title, pills, a
  key/value `.specs` list and a `.catch` box on the left, a `.steps` list
  numbered 01, 02, 03 on the right.
- `.card` with a dotted `.thumb`, used for the Path section.
- `.figure`, the dotted frame the system diagrams sit in.
- `.reach`, the contact row with a monogram, a line of copy and two buttons.

**The hero drawing** (`components/HeroArt.tsx`) is the tour marketplace's
request path drawn as a dot matrix: four portals, one API, three stores, a
worker. It is generated on a 6px grid rather than drawn by hand. A few pink
cells walk down the connectors; they switch off under reduced motion.

**Copy.** First person, plain, specific. Each role opens with one paragraph of
context (what the company does, where I sat), then a numbered list of what I
did, with the figure in bold inside the sentence that explains it.

**Motion.** A 12px rise on scroll, a pulsing live dot, the pink packets in the
hero, and a two pixel progress bar. All of it stops under
`prefers-reduced-motion: reduce`.

The Tailwind token names from the previous design (`ink`, `body`, `muted`,
`faint`, `line`, `brand`, `tint`) are kept and remapped to this palette, so the
roadmap board and command menu follow it without being rewritten.

## Other decisions worth recording

**A command menu** opens on ⌘K or Ctrl+K: jump to a section, open a case study,
copy the email address, download the résumé. It renders through a portal to
`document.body`, because the sticky nav carries `backdrop-filter`, which makes
it a containing block for `position: fixed` descendants. Off a case study page,
section jumps fall back to `/#hash` navigation.

**The GitHub graph is deliberately small.** A contribution count cannot
distinguish a typo fix from a system, so it is one line and a 7px texture strip,
not a feature. The number is still pulled live from
`github-contributions-api.jogruber.de` (revalidated every six hours); if the
fetch fails the section returns `null` rather than rendering an empty grid.

**Durations are computed, not typed.** `lib/duration.ts` derives "1 yr 2 mos"
from the start date, so the page never goes stale.

**Mobile has its own information density**, not just responsive CSS: a real menu
in place of a lone Email link, stacked project cards, smaller body copy, tighter
sections and chip rows that wrap instead of squeezing.

## Structure

```
app/
  layout.tsx           metadata, JSON-LD Person schema, the frame
  page.tsx             homepage composition
  work/[slug]/page.tsx case studies (SSG from lib/work.ts)
  roadmap/page.tsx     private prep tracker, noindex
  globals.css          tokens, page components, utilities
components/
  Nav  Masthead  HeroArt  Experience  Work  Path
  Toolkit  Contributions  Contact  Footer
  ProjectVisual  Diagram  TechIcon  Rich
  RoadmapBoard                          (client, localStorage)
  Reveal  ScrollProgress  CommandMenu     (client components, with Nav)
lib/
  work.ts         projects and their decision logs
  roadmap.ts      the prep plan behind /roadmap
  duration.ts     live role durations
  icons.ts        generated brand marks
public/
  Prasanna-Wagh-Fullstack-Engineer.pdf
  work/           project screenshots (optional, see above)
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
