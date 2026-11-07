# CHRONICLES — Hackathon Website · Project Brief & Build Plan

> **Read this first in any new chat.** It carries everything decided so far, so the
> build can start without re-explaining the event. Written 24 Oct 2026.

---

## 0. TL;DR

- **What we're building:** the official public website for **CHRONICLES — One Multiverse. Infinite Possibilities.**, a multi-college hackathon by the **Microsoft Innovation Club (MIC), VIT Chennai**.
- **Look and feel:** a **Loki / TVA-inspired** experience. Retro-futurist 1970s bureaucracy: amber CRT terminals, case files, timelines, time doors. It is fused with the existing Chronicles poster identity (deep green + cream + compass-star wordmark).
- **Mascot:** a Miss-Minutes-style animated clock guide. ⚠️ Read §5 before designing her.
- **Bar:** really, really cool. Cinematic transitions, scroll storytelling and micro-interactions, while staying fast, accessible and readable.
- **Not in scope:** registration backend. Registration happens on **VIT Eventshub**; the site links out.
- **Inputs still coming from the organizer:** UI reference screenshots go in `references/ui-screenshots/`. See §13 for the rest.

---

## 1. Folder map

```
chronicles-hackathon-site/
├── PROJECT_BRIEF.md            ← this file (source of truth for decisions)
├── assets/brand/
│   ├── poster.png              ← official poster (2048×768), green/cream
│   ├── wordmark.png            ← CHRONICLES wordmark, transparent, cream (#E2DBBF-ish)
│   └── glyph.png               ← compass-star glyph (favicon)
└── references/
    ├── ui-screenshots/         ← DROP TVA/Loki UI reference images here
    └── pitch/event-data-from-pitch.ts  ← latest event data from the SWC pitch deck
```

Sister project: `../mic_swc_pitch/` is the React slide deck used to pitch Chronicles to SWC / faculty.
- GitHub (private): https://github.com/sudeep-makindar/chronicles-swc-pitch
- Stack: Vite + React 19 + TS + Tailwind v4 + Motion + Lucide, fonts via @fontsource.
- Sponsorship brochures (e.g. Spicy Samayal) are in `../mic_swc_pitch/brochures/`.

---

## 2. Event facts (source of truth)

Pulled from `references/pitch/event-data-from-pitch.ts` (latest as of 24 Oct 2026).
**Re-confirm anything marked ⚠️ before it goes on a public page.**

### Identity
| | |
|---|---|
| Name | **CHRONICLES** |
| Tagline (final, never change) | **One Multiverse. Infinite Possibilities.** |
| Organizer | Microsoft Innovation Club (MIC), VIT Chennai |
| Host | VIT Chennai |
| Type | Multi-college hackathon, chapter-based |

### Format: the "multiverse" model
- Inspired by district-wise exams and preliminary rounds.
- Each participating college runs its own **chapter round** (internal hackathon).
- The **top 5 teams** from each college qualify for the **Grand Finale at VIT Chennai**.
- Naming:
  - Chronicles — Chennai Chapter
  - Chronicles — Delhi Chapter
  - Chronicles — [College's district] Chapter
  - Chronicles Grand Finale — VIT Chennai
- Don't invent extra stages, elimination rounds or judging rules.

### Dates
| Event | Date | Detail |
|---|---|---|
| VIT Chennai chapter round | **5 Dec 2026** | Kamaraj Auditorium · 8-hour sprint · 8:00 AM – 6:30 PM |
| Other colleges' chapter rounds | ⚠️ TBD | Don't invent dates |
| **Grand Finale** | **12–13 Dec 2026** | VIT Chennai |

### Scale (targets, not results)
- **25+ colleges** targeted.
- **350–450 participants per college** in chapter rounds, so **8,750–11,250+ total** (projection).
- **~100 teams** at the Grand Finale (25 × 5 is conditional; the pitch used ~100).
- Only Founders was cited internally as the inspiration for this scale. It is not a Chronicles stat.

### Colleges
Listed as confirmed in the pitch data:
- MBIT (Hyderabad)
- SNU (Delhi)
- SASTRA (Thanjavur)
- Kongu Engineering College (Erode)
- Valluvar College (Karur)

⚠️ Same file also says `confirmedChapters = 4`. Resolve 4 vs 5 before publishing, and get each college's OK to show its name and logo.

### Jury
- **16 judges**, including **3 international jurors**.
- Backgrounds: Oracle, startup founders, MNCs, industry professionals.
- Names and photos are still to be supplied. Use placeholder cards ("Classified — Variant file pending") until then.
- Evaluation dimensions (subject to the final rubric): Innovation, Technical implementation, Problem-solving, Feasibility, Potential impact.

### Sponsors: credits and in-kind
Headline in the pitch: **₹1 crore+ in credits**.

| Partner | Field | Offer |
|---|---|---|
| OpenAI | ChatGPT | ChatGPT Plus for every Grand Finale participant (worth ₹50 lakh+) |
| ElevenLabs | Voice AI | ₹20 lakh credits |
| n8n | Workflow automation | ₹15 lakh credits |
| TrainSec | Cybersecurity training | ~₹10 lakh of courses for winners |
| CodeCrafters | Dev learning | ₹3.5 lakh credits |
| XYZ Domains | Domains | $5,000 credits |
| Domele Domains | Domains | $2,000 credits |
| MongoDB | Data platform | Premium-tier DB access for all participants |
| DeepOcean | Tech platform | 3 months platform access for all participants |
| Logitech | Hardware | Keyboards and mice as prizes |
| Unstop | Competitions | Goodies: stickers, T-shirts, notebooks, merch |

⚠️ Get each sponsor's written OK on **logo use and the stated value** before going public. Public claims are stricter than an internal pitch.

### Sponsors: internships
| Partner | Field | City |
|---|---|---|
| Skillmate | Cybersecurity | Chennai |
| Relevance | AI | Chennai |
| Monolith Solutions | Cybersecurity | |
| Arpina Solutions | Health tech | |
| Healthmate AI | Health tech · AI/ML | |
| D Square Cyber Labs | Fintech | |

### Sponsors: monetary
- **Confirmed:** Spicy Samayal (startup), ₹45,000.
- **Expected, not confirmed** (do not show publicly until confirmed):
  - MGM Healthcare, ~₹90k
  - Sarvam AI, ~₹60k
  - Relevance, ₹50k
  - Royal Enfield, ~₹30k
  - Exasol (Germany), ~$300
- **Snacks partner:** Farmly, ~₹80,000 worth.

### Support every chapter college gets
- **Unified platform:** the website and portals, plus logistics support.
- **Tech credits** from sponsors.
- **Problem statements** and use cases for each college.
- **One shared evaluation criteria** for every chapter.
- **Further benefits:** a ready round framework, a path to the finale (top 5), an Unstop listing, and marketing through MIC's outer circle.

### Planned digital systems (the website is #1)
1. **Official hackathon website** ← this project
2. **VIT Eventshub:** registration (external link)
3. Team & table management portal
4. Digital venue map
5. Event management portal (organizers)
6. Judging & jury portal

Only #1 is in scope now. Design the site so #3–#6 can later live under it (e.g. `/portal/*`), sharing the design system.

### Approval status
The SWC pitch was prepared mid-Oct 2026. ⚠️ Confirm the outcome before public launch, and whether any SWC/VIT branding or disclaimer must appear.

---

## 3. Creative direction: "Chronicles × TVA"

### The idea
The visitor is a **Variant** who has wandered into the **Time Variance Authority** of Chronicles. The site is the TVA's case-management system. Every college is a **timeline (branch)**, the chapter rounds are **branch events**, and the Grand Finale is the **Nexus**, where all timelines converge at VIT Chennai. The mascot is the clerk who processes you.

This maps 1:1 onto the real format (many chapter rounds → one finale), so the theme explains the event instead of decorating it.

### Vocabulary map (use consistently, but keep plain-English subtitles)
| Real thing | TVA framing | Plain label shown alongside |
|---|---|---|
| Register | "Report for processing" | Register |
| Participant | Variant | Participant |
| Team | Variant squad / Unit | Team |
| College | Timeline / Branch | College chapter |
| Chapter round | Branch event | Chapter round |
| Grand Finale | The Nexus · Convergence | Grand Finale |
| Problem statements | Case files | Problem statements |
| Judges | Judges / Hunters | Jury |
| Sponsors | Allies of the Sacred Timeline | Sponsors |
| FAQ | Orientation | FAQ |
| Schedule | Temporal schedule | Schedule |
| Countdown | Time until convergence | Countdown |

Rule: **themed words are flavour, plain words are navigation.** Someone who's never seen Loki must still find "Register", "Schedule" and "FAQ" instantly.

### Visual language
TVA aesthetic: retro-futurist 1970s office-brutalism, plus the poster.
- **Surfaces:** warm paper/manila, olive and khaki panels, wood-brown accents, deep forest green (from the poster).
- **Light:** amber / orange CRT glow, soft bloom, warm vignette.
- **Texture:** subtle film grain, CRT scanlines (on "screen" elements only), paper fibre on cards, stamp ink.
- **Graphics:**
  - case files and folders with tabs
  - rubber stamps (PROCESSED, CLASSIFIED, PRUNED, APPROVED)
  - punch-card / ticket shapes
  - pneumatic-tube capsules
  - rotary dials and analog gauges
  - branching timeline lines
  - the poster's concentric rings and compass-star
- **Type:**
  - Display: the Chronicles wordmark image, plus a condensed retro sans for TVA headings. Candidates: "Big Shoulders Display", "Oswald", "Bebas Neue", "Antonio".
  - Secondary display: the pitch's serif, Cormorant Garamond, for elegant moments (tagline, quotes).
  - Terminal/data: a mono such as "VT323", "IBM Plex Mono" or "JetBrains Mono" for readouts, case numbers, timestamps.
  - Body: Inter (or IBM Plex Sans) for readability.
- **Draft palette** (finalize against the reference screenshots):
  | Token | Hex | Use |
  |---|---|---|
  | `--tva-amber` | `#E8A33D` | glow, primary CTA, highlights |
  | `--tva-orange` | `#D9692B` | alerts, "Nexus event" states |
  | `--tva-olive` | `#5B5A2E` | panels |
  | `--tva-khaki` | `#B8A77A` | secondary surfaces, borders |
  | `--tva-paper` | `#EDE3C8` | cards, text on dark (≈ poster cream) |
  | `--tva-brown` | `#3A2A1C` | wood, deep backgrounds |
  | `--chron-green` | `#1E431F` → `#2A4D2A` | poster green, hero and the Sacred Timeline |
  | `--crt-black` | `#0E0C08` | terminal screens |
  | `--ink-red` | `#A3372A` | rubber-stamp ink |

**Bridging the poster with TVA:** poster green is the "Sacred Timeline" colour and TVA amber is the "Authority" colour. The cream wordmark sits on both.

### Original vs. borrowed (keep us safe)
- ✅ We can use the general **aesthetic**: retro-futurism, CRTs, amber, case files, branching timelines.
- ❌ Don't use Marvel/Disney logos, the actual TVA logo, screenshots or stills from the show, show audio, or the show's exact typefaces if licensed.
- ✅ Draw all graphics originally: SVG, CSS, canvas.

---

## 4. Site map & page-by-page plan

Single-page-first landing with deep sections, plus a few sub-routes. Route names are plain; headings are themed.

### `/` Home: "The Sacred Timeline"
1. **Boot / processing intro** (first visit only, skippable, ~3–4 s)
   - A CRT powers on: amber text types "TIME VARIANCE AUTHORITY · CHRONICLES DIVISION · PROCESSING VARIANT…"
   - A stamp slams "PROCESSED", the screen tears, and the hero is revealed.
   - Remembered in localStorage; a "Skip" button is always visible; replaced by a fade under reduced motion.
2. **Hero**
   - Chronicles wordmark over the poster's rings.
   - Tagline, **countdown to 12 Dec 2026** shown as flip-clock or nixie-tube digits ("Time until convergence").
   - Primary CTA **Register on VIT Eventshub**; secondary **Bring Chronicles to your college**.
   - Mascot pops in from the side with a speech bubble.
3. **What is Chronicles**
   - A short manifesto in a case-file layout.
   - Three stat dials: 25+ colleges · 8,750+ builders · 1 Nexus.
4. **The multiverse model** (signature scroll scene)
   - Pinned section. As you scroll, timelines branch out from college nodes, each "runs" its chapter round, the top 5 light up, and all lines converge into the Nexus at VIT Chennai.
   - Plain-language captions step through: Chapter round → Top 5 qualify → Grand Finale.
5. **Timeline / schedule**
   - Horizontal "temporal schedule" reel.
   - Fixed dates: 5 Dec (VIT Chennai chapter, Kamaraj Auditorium, 8 AM – 6:30 PM) and 12–13 Dec (Grand Finale).
   - Other dates show "Pending temporal clearance" (TBD).
6. **Chapters** (preview)
   - Interactive India map or branch diagram of chapter colleges, status-tagged (confirmed / onboarding).
   - Links to `/chapters`.
7. **Prizes & perks**
   - "Confiscated Infinity-grade assets" vault drawer: credits headline, OpenAI / ElevenLabs / n8n …, internships, hardware and goodies.
   - Each item is a pull-out file-cabinet drawer.
8. **Case files** (problem statement tracks)
   - Folders with tabs. Hover lifts a folder; click opens it.
   - Show "CLASSIFIED — declassified on [date]" until statements are released.
9. **Jury**
   - "Hunter roster" of ID-badge cards with flip animation. 16 slots, 3 marked international.
   - Placeholders until names arrive.
10. **Sponsors**
    - "Allies of the Sacred Timeline", tiered.
    - A marquee of logos on a pneumatic tube or conveyor.
11. **FAQ: "Orientation"**
    - The mascot asks the questions; accordion answers in a terminal style.
12. **Footer**
    - MIC, VIT Chennai, socials, contact, code of conduct, "© 2026 Chronicles".
    - Easter-egg input field "Enter TemPad code" for hidden messages.

### `/chapters`
- A grid/map of all chapter colleges: city, round date (or TBD), status, and qualifiers once known.
- **"Bring Chronicles to your college" form**
  - Front-end only.
  - Submits to a Google Form, Tally, or Formspree endpoint (decide in §13).
  - Fields: college, city, coordinator, email, phone, expected participants.

### `/chapters/:slug` (optional, phase 2)
- A per-chapter page: date, venue, local coordinator, registration link, results.

### `/finale`
- Grand Finale details: dates, venue, hour-by-hour schedule (when final), travel/stay notes, rules.

### `/rules` and `/code-of-conduct`
- Plain, readable document pages, lightly themed as "TVA Directive 1-A".

### `/404`
- "You have been pruned." The mascot shrugs, with a button "Return to the Sacred Timeline".

### Later: `/portal/*`
- The team/table portal, venue map, judging. Out of scope now; keep the router and design system ready.

---

## 5. The mascot (Miss Minutes-style) ⚠️ decide first

The organizer wants **Miss Minutes as the mascot**. Miss Minutes is a Marvel/Disney character: her name, design and voice are their IP. This site will be public, carry sponsor logos (OpenAI, MongoDB, etc.) and be shared widely, so using her exact design or name is a real takedown risk and could embarrass sponsors or VIT.

Recommended options:
1. **Original "inspired-by" mascot (recommended)**
   - Our own clock character with the same personality: cheerful, Southern-sassy, slightly ominous, helpful bureaucrat.
   - A visibly different design: e.g. a pocket-watch or desk-clock body with the poster's compass-star as her face, green and cream with amber.
   - Own name, e.g. "Miss Moments", "Tick", "Chrono", "Minnie Chronicle". Pick one.
2. Use the name only as an affectionate in-joke in copy ("our very own Miss Minutes"), with an original drawing.
   - Lower risk than copying the art, still not zero.
3. Use Miss Minutes as-is.
   - Fine for an internal or college-only one-off; not recommended for a public sponsor site.

Mascot behaviour (whichever option):
- Built in SVG, animated with Motion; optionally **Rive** for a rigged, state-machine character (idle, talk, wave, point, shrug, celebrate).
- Appears as a **guide**:
  - greets on first load
  - comments on the section in view ("Ooh, case files! Don't peek, they're classified.")
  - reacts to hovering the CTA
  - celebrates when the countdown hits a milestone
  - runs the 404 page
- Speech bubbles use a typewriter effect, are short, and are dismissible. A "Mute mascot" toggle hides her (saved in localStorage).
- Never block content, never auto-play audio.

---

## 6. Motion & interaction design

Motion principles:
- **Every big animation tells the multiverse story:** branch, converge, process, stamp.
- Snappy UI motion (150–300 ms); cinematic only at section entrances and page changes.
- Full `prefers-reduced-motion` support: swap to fades, disable the scroll-jacking pin, stop the CRT flicker.
- Target 60 fps on a mid-range Android phone. Animate only `transform`, `opacity`, `filter`, and SVG `pathLength`.

Signature moments:
| # | Moment | How |
|---|---|---|
| 1 | Boot / processing intro | Motion timeline + CSS CRT power-on (scale-Y line → full screen, flicker), typewriter, stamp slam |
| 2 | **Time Door page transitions** | Route change: an amber door-frame rectangle expands from the clicked link and wipes the screen, the new page renders behind, the door closes. Motion `AnimatePresence` + shared layout or a clip-path wipe |
| 3 | Branching timeline scroll scene | GSAP ScrollTrigger (pin + scrub) or Motion `useScroll`; SVG paths with `pathLength`; nodes light in sequence |
| 4 | Countdown | Flip-clock or nixie digits, per-digit flip animation; amber glow pulse each minute |
| 5 | CRT text | Scanline overlay + RGB-split glitch on hover for terminal headings (CSS only) |
| 6 | Case-file folders | Hover lift + tab peek; click opens a full-screen "file" with paper texture; stamp animation on reveal |
| 7 | Rubber-stamp CTA | Register button gets an ink stamp on press (scale overshoot + rotate jitter) |
| 8 | Cursor | Custom cursor: a small amber reticle that grows on interactive elements; TemPad-style trail optional. Disabled on touch |
| 9 | Ambient | Slow-rotating poster rings, drifting dust motes (very subtle, low count), film grain |
| 10 | Pruning glitch | On the 404, or the "Enter TemPad code" easter egg: screen tears into slices and dissolves |
| 11 | Smooth scroll | Lenis, synced with ScrollTrigger |
| 12 | Sound (opt-in only) | Off by default; a toggle enables a soft CRT hum, typewriter ticks, stamp thud. Royalty-free / self-made only |

---

## 7. Tech stack

Match the pitch deck so code and design tokens can be shared:
- **Vite + React 19 + TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/vite`), with tokens in CSS `@theme`
- **Motion** (`motion/react`) for component animation, presence and layout transitions
- **GSAP + ScrollTrigger** for the pinned scroll scenes (free for this use)
- **Lenis** for smooth scrolling
- **React Router** for routes and the time-door transitions
- **Lucide React** for UI icons; custom SVG for themed icons
- **@fontsource/** packages for self-hosted fonts
- Optional:
  - **Rive** (`@rive-app/react-canvas`) for the mascot
  - **Three.js / React Three Fiber** only if a 3D hero is chosen (watch the bundle size)
- **Content:** typed TS config files in `src/content/` (event, chapters, sponsors, jury, faq, schedule), same pattern as the pitch's `event.ts`. Non-devs edit one place.
- **Hosting:**
  - Static deploy to Vercel / Netlify / GitHub Pages / Cloudflare Pages.
  - A custom domain is TBD; XYZ Domains is a sponsor, so a `.xyz` may be free.
- **Forms:** no backend. Tally, Google Forms or Formspree embed/endpoint.
- **Analytics:** privacy-friendly (Plausible, Umami, or Vercel Analytics). Optional.

### Proposed structure
```
src/
  content/       event.ts chapters.ts sponsors.ts jury.ts faq.ts schedule.ts tracks.ts
  design/        tokens.css  textures/  (grain, paper, scanlines)
  components/
    tva/         CrtScreen, CaseFile, Stamp, Dial, NixieCountdown, TimeDoor, Ticket, Drawer
    mascot/      Mascot.tsx, SpeechBubble.tsx, useMascot (section-aware lines)
    layout/      Nav, Footer, PageTransition, SmoothScroll, Cursor
  sections/      Hero, About, Multiverse, Schedule, ChaptersPreview, Prizes, Tracks, Jury, Sponsors, Faq
  pages/         Home, Chapters, Finale, Rules, CodeOfConduct, NotFound
```

---

## 8. Quality bar
- **Performance:**
  - Lighthouse ≥ 90 on mobile.
  - Hero LCP < 2.5 s.
  - Lazy-load sections below the fold.
  - Compress textures (AVIF/WebP); SVG for graphics.
  - Keep JS lean: code-split GSAP and the mascot.
- **Accessibility:**
  - WCAG AA contrast (amber on black is fine; check khaki on olive).
  - Full keyboard navigation and visible focus.
  - Reduced motion supported.
  - Alt text throughout.
  - Captions for any audio.
  - The mascot can be muted.
- **Responsive:**
  - Mobile-first.
  - Scroll scenes get a simplified vertical version on phones.
  - Custom cursor and hover effects off on touch.
- **SEO / social:**
  - Title, description, OG image (wordmark on green with TVA amber), favicon from `glyph.png`.
  - JSON-LD `Event` schema with the Grand Finale dates and location.

---

## 9. Accuracy rules (carried over from the pitch, stricter for public)
1. **Never invent:** names, dates, venues, prize amounts, sponsor deliverables, college participation or judge identities.
2. **Show status:** clearly label targets as targets ("25+ colleges targeted"), and mark TBD items as TBD (themed as "Pending temporal clearance").
3. **Permission first:**
   - Only show a sponsor or college logo once they've agreed to appear publicly.
   - Expected-but-unconfirmed sponsors stay off the site.
4. **Editable config:** all facts live in `src/content/*.ts`, never hard-coded in components.

---

## 10. Build phases

Today is 24 Oct 2026. The VIT Chennai chapter round is on 5 Dec, so registration needs to be open well before. The milestone order is fixed; the dates are suggestions to confirm.

| Phase | Output | Suggested target |
|---|---|---|
| 0. Inputs | Reference screenshots, mascot decision (§5), Eventshub link, confirmed sponsor/college lists | ASAP |
| 1. Design system | Tokens, fonts, textures, core TVA components (CrtScreen, CaseFile, Stamp, NixieCountdown, TimeDoor), mascot v1 | ~2–3 days |
| 2. Home MVP | Hero + countdown + register CTA + About + Schedule + FAQ + footer, deployed | **Live early, so registrations can start** |
| 3. Story & depth | Multiverse scroll scene, Chapters page + "Bring to your college" form, Prizes vault, Sponsors, Jury | following week |
| 4. Delight | Boot intro, time-door transitions, mascot reactions, easter eggs, sound toggle | following |
| 5. Hardening | Performance, a11y audit, mobile pass, OG/SEO, content proofread, sponsor sign-off | before the public push |
| 6. Event-time | Live schedule updates, results/qualifiers per chapter, finale info | Dec |

---

## 11. Content still to write (copy deck)
- Manifesto / About (~80 words, TVA voice + plain summary).
- Mascot lines per section (5–8 short lines each).
- FAQ:
  - Who can participate? Team size? Cost?
  - Do I need to travel for the finale?
  - Food/stay? What should I bring?
  - How do the chapters work?
  - How do I bring Chronicles to my college?
- Rules / code of conduct (needs organizer input).
- Problem statement tracks (from the organizers, when ready).

---

## 12. Decisions already made (don't re-litigate)
- The tagline is final: **One Multiverse. Infinite Possibilities.**
- Poster identity (green/cream wordmark, compass-star, rings, diamond rules) stays part of the brand.
- Registration runs through **VIT Eventshub**. We don't build a registration system.
- The chapter → top 5 → Grand Finale model is the format; no extra stages.
- Stack: Vite + React + TS + Tailwind v4 + Motion (consistent with the pitch deck).

---

## 13. Open questions for the organizer
1. **Mascot:** option 1, 2 or 3 from §5? If original, which name?
2. **UI references:** drop the screenshots in `references/ui-screenshots/`, with a note on what you like in each.
3. **Registration:** the VIT Eventshub URL. Does it cover only the VIT Chennai round, or other chapters too?
4. **Colleges:** 4 or 5 confirmed? Can we show their names and logos?
5. **Sponsors:** which ones have approved public logo use and stated values? Collect their logo files (SVG preferred).
6. **SWC approval:** granted? Any required VIT branding or disclaimer?
7. **Team size and eligibility** rules; **fees** (if any).
8. **Problem statements / tracks:** count and release date.
9. **Domain and hosting:** custom domain? Who owns the deploy account?
10. **Contacts:** official email, phone, socials (Instagram, LinkedIn).
11. **"Bring Chronicles to your college" form:** Google Form, Tally or Formspree, and who receives it?
12. **Sound:** want the opt-in sound design at all?
