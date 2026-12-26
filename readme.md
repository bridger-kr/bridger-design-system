# Bridger Design System

> 어려운 공공 API를 하나로 이어주는 서비스 — *Bridger connects scattered Korean public-data APIs into one.*

Bridger (브릿저) is a managed
gateway that connects Korean public-data OpenAPI services to Claude, ChatGPT,
MCP clients, and server-side REST callers through **one** managed endpoint. It
handles the hard parts of public data — service-key registration, response
normalization, selected-tool exposure, and audit logging — so a person can pick
a government API and have it answerable from an AI client or a server in minutes.

This project is the **design system** for Bridger: tokens, fonts, foundation
specimens, reusable React components, and full-screen UI-kit recreations of the
two product surfaces.

---

## Using the packages

This repo is a **pnpm monorepo** that ships two publishable packages plus a
private Figma plugin:

| Package | Distribution | What it is |
| --- | --- | --- |
| [`@bridger-kr/tokens`](packages/tokens) | npm | Design tokens — CSS custom properties (`--dt-*`) + typed TS token objects + Pretendard webfont. |
| [`@bridger-kr/react`](packages/react) | npm | Typed React components (`.tsx`), tree-shakeable, ESM + CJS + `.d.ts`. The public API is enumerated in `DESIGN.md` §9. |
| [`bridger-figma-plugin`](packages/figma-plugin) | Figma Community | Private plugin that builds Variables/Styles/Component Sets from the tokens. Not on npm. |

### Install

```sh
pnpm add @bridger-kr/react @bridger-kr/tokens react react-dom
```

### CSS setup

Import the token contract once, then the React component styles:

```ts
import '@bridger-kr/tokens/css';   // fonts + dt.reset + --dt-* variables
import '@bridger-kr/react/styles.css';
```

All DS rules ship inside `@layer dt.reset, dt.tokens, dt.base, dt.components, dt.utilities;`, so unlayered app CSS always wins — no `!important` needed for overrides. Element defaults (`body`, headings, `code`) are opt-in via `@bridger-kr/tokens/css/base`. Tailwind v3 consumers should disable `preflight` (the DS `dt.reset` layer owns the reset); see `packages/react/README.md` and `DESIGN.md` §9.9 for the full consumer contract.

### React usage

```tsx
import { Button, Table, CommandPalette } from '@bridger-kr/react';
```

Category-level subpath imports for maximum tree-shaking:

```tsx
import { Button } from '@bridger-kr/react/components/core';
```

### Tokens in TS/JS

```ts
import { colors, spacing, typography } from '@bridger-kr/tokens';
colors.light.accent; // "#ec5e1f"
```

### Figma plugin

Private — distributed via **Figma Community** (manual desktop submission, not
npm). See [`packages/figma-plugin/store-assets/PUBLISH.md`](packages/figma-plugin/store-assets/PUBLISH.md).

### Develop

We support Node.js 22.13 and later. Use Node.js 26 for development (`nvm use`).

```sh
pnpm install
pnpm generate     # regenerate the root mirror (components/ + tokens/) from packages/
pnpm build        # build all packages
pnpm typecheck
pnpm test
```

---

## The product, in one picture

Bridger should feel like a **quiet product console** for people who repeatedly
inspect, compare, activate, and operate public-data APIs. It is restrained,
dense, and work-focused — not illustrative or promotional. The UI should feel
trustworthy, exact, and Korean-product native.

Two surfaces share one token contract:

| Surface | What it is | Tone |
| --- | --- | --- |
| **Console / Portal** (`portal.bridger.kr`) | The core product. Dashboard, government-API catalog, tool list, execution logs, API keys, usage. A dense, scannable operations console. | Quiet, tabular, work-focused |
| **Landing** (`bridger.kr`) | Korean-first marketing site (English under `/en`). Flat, left-aligned product hero, tool categories, examples, connector guides. | Confident, technical, still restrained |

Operational identifiers stay unchanged in copy: `bridger.kr`, `api.bridger.kr`,
`mcp.bridger.kr/mcp`, `portal.bridger.kr`. User-facing brand name is **Bridger**
or **브릿저**.

---

## Sources this system was built from

Store these even though the reader may not have access — they are the source of truth.

**GitHub (org `bridger-kr`)** — explore these to build better Bridger designs:
- [`bridger-kr/bridger-web`](https://github.com/bridger-kr/bridger-web) — frontend monorepo: `landing/` (Vite marketing app) and `dashboard/` (Vite console app). It consumes this repo through `@bridger-kr/react` and `@bridger-kr/tokens`.
- [`bridger-kr/bridger-ops-bot`](https://github.com/bridger-kr/bridger-ops-bot) — ops automation bot.
- [`bridger-kr/bridger-spec`](https://github.com/bridger-kr/bridger-spec) — OpenAPI presets + codegen (mcp-gen, openapi-gen).

Key files lifted into this system: the original Bridger web token contract,
`colors_and_type.css`, `dashboard/src/styles.css`, `dashboard/tailwind.config.ts`,
`landing/src/components/BrandLogo.jsx`, plus agency logos and the Pretendard webfont.

**Figma** — `DXAVhKo8uCGJ4HSQYAq9dY` (mounted). The production component
library uses **Pretendard + JetBrains Mono** and persimmon `#ec5e1f` per
`packages/tokens/css/contract.css` and `DESIGN.md`. The current BrandLogo source
is the Figma component page: `BrandLogo` exposes wordmark `lg` / `md`, plus
`Symbol` and `Favicon` variants for constrained icon surfaces.

**`DESIGN.md`** (provided) — the brand's written design canon. Its rules are
encoded throughout this system.

---

## Brand mark (v4)

The logo is a **text wordmark — `Bridger` in Pretendard Variable, weight 600,
neutral ink** — paired with the **persimmon square-b mark**. No period, no other
punctuation. In product UI render the wordmark with `BrandLogo` from
`@bridger-kr/react`; for everything else use the canonical files in
`assets/brand/` (`logo.svg`, `mark.svg`, `favicon.svg`, icons, og image). Do not
recreate a page-local logo, and do not ship the retired marks (the `Bridger.`
persimmon-period Figma wordmark, `digitalsolveup-logo.svg`, or the docs
monospace-`B` badge). See `DESIGN.md` §15 for the full canon.

---

## CONTENT FUNDAMENTALS — how Bridger writes

**Language.** Korean-first. The console UI is almost entirely Korean; English is a
parity locale under `/en`. Korean copy uses `word-break: keep-all` so phrases
don't break mid-word.

**Voice.** Terse, operational, declarative. Copy reads like a competent console,
not a salesperson. Sentences are short and often verb-final fragments:
"OpenAPI 스펙을 MCP 도구로 변환." / "키는 게이트웨이에서 보호." / "selected/configured 도구 상태 점검."

**Person.** Mostly impersonal/imperative — instructions and states, not "you"/"we"
chatter. Buttons are bare verbs: `재시도`, `로그 열기`, `키 등록`, `원본 열기`,
`지금 재시도`. Section titles are noun phrases: `연결 상태`, `최근 파이프라인`, `첫 MCP 도구 만들기`.

**Casing.** Korean has no case. For Latin, short technical tokens stay UPPERCASE
(`MCP`, `REST`, `GET`) and live inside mono chips/badges — never as a decorative
kicker above a heading. Technical identifiers keep their exact casing
(`bridger.kr`, `data.go.kr`, `service_key`). Numbers use tabular figures.

**Mixed script.** Korean labels routinely embed English technical terms inline:
"MCP 도입 전 API 운영 계층", "OpenAPI 스펙", "서비스키 테스트". This is correct and native — do not translate the technical terms.

**Tone of status.** Error messages are calm and recovery-oriented, never alarmist:
"게이트웨이 응답 지연. 네트워크 또는 서버 상태 확인 필요." Always pairs a problem with a next action.

**Emoji.** None. Ever. Iconography is Lucide line icons only.

**Examples to emulate:**
- Hero idea: "어려운 공공 API를 하나로 이어주는 서비스"
- Onboarding step: "API 등록 — OpenAPI 스펙을 MCP 도구로 변환."
- Catalog category: "날씨 · 36" / "부동산 · 27"
- Free tier hint: "무료 한도 100회/일"

---

## VISUAL FOUNDATIONS

**Theme (v2).** **Light is the default** and the design lead — premium, bright,
crafted (the bar is flex.team / channel.io / stripe.com, *never* generic Tailwind
AI-slop or dark-glow dev-SaaS like doppler/starburst). **Dark is a full-parity
alternate** (`:root[data-theme='dark']` / `.dark`) — the console-native mode. Both
are designed deliberately.

**Color (v2).** Achromatic neutral surfaces (`#ffffff` bg → `oklch .9875`
surface → `oklch .97` sunken), neutral gray text (`oklch .205`, strong
`oklch .145`, muted `oklch .54` — AA on every surface), and a single
**persimmon** action color (`#ec5e1f` fill / `#b83c0d` when it renders as text)
used for *one* main action per screen plus active/focus. Cobalt, success,
warning (amber), danger are **status-semantic only** — same hue in both themes,
never decoration. No second decorative accent, no purple/indigo gradients, no glow.

**Type.** Pretendard Variable for all Korean + UI; JetBrains Mono for code, API
paths, request IDs, timestamps, methods. Letter-spacing stays 0em for body/labels
(tight negative tracking only on large H1/H2 display). H1/H2 are reserved for real
page headings; H3 (20px/600) titles panels and sections. **No eyebrow kickers** —
a section leads with its noun-phrase title, not an uppercase mono label above it.

**Spacing.** 4 / 8 / 16 / 24 / 40 / 64 / 96 / 128. Console layouts are dense but
organized — stable grid tracks, compact controls, predictable navigation. Panels
share hairline 1px borders rather than gaps; rows divide with internal borders.

**Backgrounds.** Flat, light surfaces. Decoration is sparing: a soft warm **radial
wash** + low-opacity **dot grid** behind the hero, masked with a radial fade. No
gradient blobs, no full-bleed photography in product, no illustration, no glow.
Code blocks are kept **dark on the light page** (Stripe-style) for contrast.

**Elevation & depth (v3 — de-slopped).** Structure reads from **hairline borders**,
not float. A card at rest is a bordered plane on a 1px `--dt-border`
hairline with **no resting shadow** — soft layered "float on warm light" shadows were the
biggest AI-slop tell and have been retired. Shadows are reserved for layers that
*genuinely* float — menus, toasts, dialogs, and the palette all share one
`--dt-shadow-overlay`. Hover emphasis comes from a stronger hairline. Dense data UIs divide with internal 1px
borders. Focus = 3px accent ring. **Never card-in-card.**

**Shape / radius (v3).** Crisp, barely-there softening — slightly rounded, never
bubbly. Compact controls/tags 4px, interactive controls 6px, cards and
large surfaces 8px, true pills/avatars/dots full. Radius is paired with a **hairline**, not a shadow:
a bordered plane reads as structure, a rounded box floating on shadow reads as slop.

**Borders.** Hairlines are the primary structural device. `--dt-border`
(ink 10% alpha) for dividers/planes; `--dt-border-strong` (ink 18% alpha) for
framing a surface against the page. Cards are separated from the page by their **border**, not a shadow;
tables and stat rows divide with internal 1px borders.

**Motion.** Calm and fast. Ease `cubic-bezier(0.23,1,0.32,1)`, durations 120–160ms.
Hover = border brightens + surface lifts one tonal step.
Press = `scale(0.97)`. Entrances are short fades inside the motion band.
No bounce, no infinite decorative loops (except the deliberate logo line-draw and
status pulses). All of it collapses under `prefers-reduced-motion`.

**Transparency / blur.** Mostly gone: the navbar is a flat `surface` with a
hairline border. Tints (`color-mix … 14%`) Tints (`color-mix … 14%`)
fill badges and chips.

**Cards.** `background: surface`, 1px border, 6px radius, **no resting shadow**;
on hover the border strengthens to `--dt-border-strong`.
`card-muted` = sunken well, `card-raised` = a slightly lifted tone, still flat.
Console panels are flat bordered planes.

**Badges & chips.** Classification badges are **crisp small-radius tags** with a
hairline (`.badge` = 4px radius + hairline border), never rounded-full tint cushions.
Status *pills* (`StatusPill`) stay pill-shaped — they read as live state, not tags.

**Imagery vibe.** Essentially none in product. Agency logos render monochrome /
as-is on dark surfaces. The aesthetic is terminal-adjacent: mono type, status dots,
tabular numbers.

---

## ICONOGRAPHY

- **System:** [**Lucide**](https://lucide.dev) line icons, fixed 1.75px stroke
  (`--dt-icon-stroke`), at exactly `--dt-icon-sm`/`md`/`lg` (14/16/20px). This
  is the *only* product icon set; `@bridger-kr/react` takes `lucide-react` as
  a peer and uses named imports only. Decorative "AI" icons are banned
  (`Sparkles`, `Wand*`, `Stars`, `Rocket`, `Zap`, `Flame` — see DESIGN.md §6).
  Common glyphs in use: `LayoutDashboard`,
  `Wrench`, `Boxes`, `LibraryBig`, `KeyRound`, `Gauge`, `Server`, `FileClock`,
  `Settings`, `Database`, `LockKeyhole`, `ShieldCheck`, `Terminal`, `Store`,
  `ArrowRight`, `CheckCircle2`, `Copy`, `ExternalLink`, `Code2`.
- **Brand / third-party logos:** [simple-icons](https://simpleicons.org) via CDN
  for client logos (Claude, OpenAI). Korean agency logos are local SVGs in
  `assets/agency-logos/` (`kma`, `molit`, `bok`, `seoul`, `gov`).
- **Status dots:** small `0.5rem` filled circles in semantic colors (success /
  warning / danger / info) — the most-used "icon" of all.
- **Emoji / unicode icons:** never. Arrows are Lucide `ArrowRight`, not `→` glyphs
  in product chrome (though `→` appears acceptably inside dense link labels).

Icons never carry meaning alone — they pair with a text label in nav, buttons, and rows.

---

## Index / manifest

**`packages/`** — the monorepo workspaces (the publishable surface):
- **`tokens/`** (`@bridger-kr/tokens`) — `css/` (`fonts`, `colors`, `typography`, `spacing`, `base`) + `src/index.ts` (typed token objects) + the Pretendard webfont. Built with tsup → ESM + CJS + `.d.ts`.
- **`react/`** (`@bridger-kr/react`) — the typed `.tsx` primitives under `src/components/{core,forms,feedback,data,navigation,product}/`. Per-component subpath exports for tree-shaking.
- **`figma-plugin/`** (`bridger-figma-plugin`, private) — `plugin/` (manifest, QuickJS-safe `code.js`, UI), `scripts/` (token/spec generators, validator, headless e2e), `store-assets/`.

**Root files** — the repo-level surface consumed by prototypes and the agent skill:
- `styles.css` — global CSS entrypoint (delegates to the generated `tokens/index.css` + `components/styles.css`).
- `tokens/*.css` — **generated** copy of `packages/tokens/css/*.css` (do not edit; regenerate with `pnpm generate`).
- `components/` — **generated** mirror of `packages/react` (`<family>/<Name>.jsx` + real `.d.ts` + `index.jsx` barrels + `lib/` + `styles.css`), plus generated `.prompt.md` and `.card.html`. Do not edit; regenerate with `pnpm generate`.
- `assets/` — `brand/` (logos, favicon), `agency-logos/` (KMA, MOLIT, BOK, Seoul, data.go.kr), `fonts/` (Pretendard Variable woff2).
- `readme.md` — this guide. `SKILL.md` — Agent Skill wrapper.

Generated-tree sources (edit these, never the mirror):
- `packages/react/src/**/*.ts(x)` → `components/` (one leading `components/` segment stripped; e.g. `src/components/core/B.tsx` → `components/core/B.jsx`, `src/lib/x.ts` → `components/lib/x.jsx`, `src/index.ts` → `components/index.jsx`)
- `packages/react/src/**/*.css` → `components/` (`src/styles.css` → `components/styles.css`, the component + state stylesheet)
- `packages/react/src/**/*.prompt.md` → `components/`
- `packages/tokens/css/*.css` → `tokens/*.css`
- `specimens/cards/<family>[-segment].card.html` → `components/<family>/`
- `scripts/generate-legacy.mjs` regenerates everything; CI fails if the committed mirror drifts from `pnpm generate`, and `pnpm verify:mirror` fails if any generated import does not resolve or is not declared in root `dependencies`.

**The components**, grouped by family:
- **core** — Button, Badge, StatusPill, Card, Input, Tabs, FilterChip (toggleable catalog filter), Chip (inline status and tag), Panel (flat section plane, exported from `core/Surface.tsx`), Section (landing band and console panel anchor), Heading + Text (type scale), Kbd (key-cap), Link (inline text link), Separator (hairline rule).
- **forms** — Select, Checkbox, RadioGroup, Switch (+ ToggleSwitch alias), Textarea, SegmentedControl, Combobox (searchable select), Slider (numeric range), FileUpload (OpenAPI-spec dropzone).
- **feedback** — Alert, Toast, Dialog, Tooltip, EmptyState, Spinner, Skeleton, Drawer (side sheet).
- **data** — Table, StatTile, Avatar, Pagination, CodeBlock (dark code surface), KeyValue (spec metadata list), LogRow (execution-log stream), UsageMeter (quota bar), CodePane (tokenized code specimen), StatPanel (multi-stat plane), CopyButton (clipboard copy with status feedback).
- **navigation** — Breadcrumb, Menu, Sidebar (console nav rail), CommandPalette (⌘K), Stepper (onboarding progress), ThemeSwitch (system/light/dark preference).
- **product** — BrandLogo (wordmark + symbol/favicon variants), SectionCard, ToolCard, ActionList + ActionListIndex (numbered guide list), AnnotationHotspot (annotated product proof, static marker), ChatBubble (composed conversation sample), ProductShell (flat composition host) + ProductSideRail, ProductPageHeader (sub-page hero), ProductTopbar + ProductTopbarMenu (landing topbar with mobile drawer), SearchPill (topbar search).

For a landing navbar that renders `ProductTopbar`, set `panelScroll` on the topbar. It forwards the option to the mobile panel containing `mobileActions` (or `actions` when omitted). Standalone `ProductTopbarMenu` accepts the same option directly. Both default to `false`. Enabling it caps the panel at `calc(100svh - 88px)` and scrolls vertical overflow. The app controls alignment, spacing, responsive placement and layout.

Every primitive is flat-by-default: a card at rest is a **bordered plane with no shadow**; shadows are for genuinely floating layers only (menus, toasts, drawers, dialogs, the palette). Inline controls use hairlines or fills, radius stays crisp (4–8px), classification badges are crisp tags (not rounded-full cushions), and color is restrained to the one persimmon + status semantics. No eyebrow kickers.

**`examples/`** — standalone demos (not part of the published library; see [`examples/README.md`](examples/README.md)):
- `ui_kits/primitives/` — Vite + React showcase built on `@bridger-kr/react` and `@bridger-kr/tokens`.
- `foundations/` — 12 specimen cards (color, type, spacing, brand).
