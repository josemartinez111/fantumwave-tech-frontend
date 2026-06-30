# 🎨 CLAUDE.md - AI Assistant Context & Instructions

> !!NOTE!! **"no code" rule — when active: ANSWER ALL USER QUESTIONS FIRST, then DO NOT generate or modify ANY code whatsoever. Wait for explicit user instruction before writing a single line. Questions always come before code.**

> `ttm` means **"talk to me"**: treat it exactly like the user said **"no code"** and discuss/diagnose first. Do not write, edit, or generate code until the user explicitly exits that mode or asks for implementation.

> 🔥🔥🔥 !!!NEVER EVER WRITE, EDIT, CREATE, OR TOUCH ANY FILE OUTSIDE THE PROJECT DIRECTORY WITHOUT EXPLICIT USER PERMISSION!!! This includes `~/.config/`, `~/.claude/`, or ANY path outside the current project root. ASK FIRST. ALWAYS. NO EXCEPTIONS. 🔥🔥🔥

> ❗️❗️❗️ **NEVER delete or move existing files unless the user explicitly requests it.** Preserve every scaffolded artifact and historical document.
> **Audience:** claude-code | **Project:** Vue.js Frontend Template
> **Type:** Reusable scaffold for FantumWave Vue 3 projects
> **Stack:** Vue 3 + Vite + TypeScript + TailwindCSS v4 + PrimeVue + Pinia

---

## 🚧 TEMPORARY PORT REFERENCES (REMOVE WHEN DONE)

> ⏳ **These are scratch references for the React → Vue port. Delete this entire section once the port is complete.**

- **Legacy React app (source of truth for the port):**
  `/Users/josemartinez/Desktop/Business Fantum Wave Software/FantumWaveTech/ReactApp_FantumWaveTechApp`
- **Structure reference (this template already covers ~90%; use only for the remaining structural decisions):**
  `/Users/josemartinez/Desktop/Business Fantum Wave Software/FantumWaveTech/FWTFullApps/FlipEffectEntireApp/flip-effect-frontend`

---

## 🎯 What This Is

Shared briefing for AI coding agents. Summarizes architecture, workflow expectations, and coding conventions. Ensures every session respects contributor preferences and production constraints.

---

## 📦 Key Dependencies

**Core:** Vue 3.5, Vue Router 5, TypeScript 5.9, Vite 7
**State:** Pinia 3 (primary — Composition API / Setup Store style)
**UI:** TailwindCSS 4.0, PrimeVue 4, @headlessui/vue, @vueuse/motion
**Icons:** lucide-vue-next, primeicons
**Backend:** @supabase/supabase-js, axios, ky
**Docs:** jspdf, jspdf-autotable, docx, export-to-csv, file-saver
**Features:** @vueuse/head, @emailjs/browser, @tsparticles/vue3, qrcode.vue, vue-qrcode-reader
**Dev:** Prettier, prettier-plugin-tailwindcss, knip, rollup-plugin-visualizer, vite-plugin-image-optimizer

---

## 🏗️ Architecture Snapshot

```
vuejs-frontend-template/
├── src/
│   ├── api/                              # Backend integration layer
│   │   ├── actions/                      # API action classes
│   │   │   └── auth/                     # Supabase auth actions
│   │   ├── context/                      # Supabase client context
│   │   ├── types/                        # API-specific types
│   │   └── utils/                        # API helpers
│   │
│   ├── app/
│   │   └── App.vue                       # Root app component (in app/ subfolder)
│   │
│   ├── assets/                           # Static assets (SVGs, images)
│   │
│   ├── components/
│   │   ├── shared/                       # Reusable shared components
│   │   │   ├── buttons/                  # FloatingButton, etc.
│   │   │   ├── footer/                   # Footer.vue
│   │   │   ├── icons/                    # SVG icon components
│   │   │   ├── navbar/                   # NavBar, NavBrand, NavCTAButton,
│   │   │   │                             #   NavHamburger, SideDrawer,
│   │   │   │                             #   DarkmodeToggleSwitch
│   │   │   └── ribbon/                   # Ribbon.vue
│   │   ├── utils/                        # Generic utility components
│   │   │   ├── AppImage.vue              # Lazy-loading image wrapper
│   │   │   └── Show.vue                  # Conditional render helper
│   │   └── index.ts                      # Components barrel
│   │
│   ├── lib/
│   │   ├── constants/                    # App-wide constants
│   │   ├── global-composables-hooks/     # Shared composables (useGradient, etc.)
│   │   ├── stores/                       # Pinia stores (Use$Name$Store pattern)
│   │   ├── types/                        # ApiActionResult, AppTheme, etc.
│   │   ├── utils/                        # date-formatter, validation, etc.
│   │   └── index.ts                      # Lib barrel
│   │
│   ├── pages/                            # Route-based page components (.page.vue)
│   │   ├── home/
│   │   │   └── home.page.vue
│   │   ├── layouts/                      # Layout components (wrap RouterView once at root)
│   │   │   └── RootLayout.vue            # Default root layout (NavBar + RouterView + Footer)
│   │   └── index.ts                      # Pages barrel
│   │
│   ├── router/
│   │   ├── routes.ts                     # Vue Router config + navigation guards
│   │   └── useNavLinks.ts                # NavLinkType + useNavLinks composable
│   │
│   ├── App.vue                           # Root entry (mounts router-view)
│   ├── main.ts                           # App bootstrap
│   └── style.css                         # Tailwind v4 design system + custom utilities
│
├── build-utils.ts                        # ImageTools, ImageOptimizer, MissionReport
├── vite.config.ts
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
└── public/
```

**Highlights:** Vue Router nested routes for opt-in layout inheritance, Supabase auth, Pinia for ALL state, native Vue lifecycle hooks, TailwindCSS v4, PrimeVue 4 (Aura), strict TypeScript.

**Navbar Desktop Note:** `NavCTAButton` ("Get Started" with spinning star) was removed from the desktop navbar — it served no purpose in the template. `DarkmodeToggleSwitch` now takes its place in the desktop `NavBar.vue` (hidden on mobile, visible tablet+). `NavCTAButton.vue` file is preserved as a scaffolded artifact.

---

## 🔗 Backend Integration

**Pattern:** Vue 3 + TypeScript → .NET 8 Minimal API + PostgreSQL (or Supabase direct)
**Auth:** Supabase (magic link, password reset)
**Privacy:** All POST requests with JSON body (no sensitive GET params)

### ☁️ Cloudflare (Workers / Proxies)

- **The Cloudflare Worker lives in `cloudflare-worker/`** at the repo root (rename the folder per project). Worker TypeScript, `wrangler.toml`, and its docs all belong there — not under `src/`. **After scaffolding, read the `TODO:` header at the top of `cloudflare-worker/app/app.ts`** — it lists every rename knob.
- **Framework: Hono** (`new Hono<WorkerHonoEnv>()`) — route grouping, `hono/logger`, `hono/cors` allowlist middleware, `app.onError`.
- **Module-based vertical-slice layout** (mirrors the .NET `Modules/` backend): `app/` (entry + server) holds `app/api-modules/` (≈ `Modules/`). Each module is a `-module/` folder. Feature modules carry the slice — `app/api-modules/base-module/{presentation,application,domain}` (add an `infrastructure/` layer only when the I/O grows; otherwise inline it in the service — base-module does); `shared-module/` (≈ `SharedModule`, flat) and `health-check-module/` (≈ `HealthCheckModule`, flattened: `presentation/` only) stay lean. No barrels — import via per-module aliases (`@app/*`, `@base-module/*`, `@health-check-module/*`, `@shared-module/*`). Add/rename a module → new `-module/` folder + its `@<name>-module/*` alias in `tsconfig.json` **and** `vitest.config.ts`. Imports flow downward only (`app/` → `api-modules/`).
- **Default modules shipped:** `health-check-module` (`GET /api/health-check` → 200, `?fail=true` → 503 — the smoke-test default) and `base-module` (a light placeholder GET API to rename + fill in). `shared-module` (`worker-env.ts` + `httpStatus.ts`) is generic, reuse as-is.
- **Models get a `Model` postfix** (`baseModel.ts`); non-model domain files (`baseConstants.ts`) take none. Both app-facing and upstream DTO models live in `domain/`.
- **Handlers: extracted, never inlined.** `createFactory<WorkerHonoEnv>().createHandlers(...)` in the endpoint, then `routeGroup.<verb>('/path', ...handlers)`. Context is `ctx` (not `c`). Hono ships status **types** only — so `shared-module/httpStatus.ts` keeps the `STATUS` const; its `HttpStatus` union is a subset of `ContentfulStatusCode`, so `ctx.json(body, status)` type-checks with no casts.
- **Route grouping declared IN the endpoint file** (mirrors the .NET pattern where `MappedXRoutes()` is declared in the endpoint class and mounted in `Program.cs`): the endpoint exports `const xRoutes = new Hono<WorkerHonoEnv>()`, and `app/app.ts` mounts it with `app.route('/api', xRoutes)`.
- **Entry split (the Cloudflare `export default {}` workaround):** `app/server.ts` is the Hono `app` + `logger` + `onError` + `scheduled` cron handler (`export const`). `app/app.ts` is the composition root: CORS allowlist, route-group mounts, the only `export default` (`{ fetch: app.fetch, scheduled }`). `wrangler.toml` `main` → `app/app.ts`.
- **Tests in `test/`** (mirrors the module tree), run with `vitest` + `@cloudflare/vitest-pool-workers` (the `cloudflareTest` plugin → `wrangler.toml`, real `workerd` + real bindings). `tsconfig` `types` includes `@cloudflare/vitest-pool-workers/types` (the `/types` subpath gives `cloudflare:test`). Assert via `SELF.fetch(...)`. Run `pm test:worker`. The worker is its own package — `pnpm install --ignore-workspace` if the repo root has a `pnpm-workspace.yaml`.
- Cloudflare-specific docs go in `cloudflare-worker/documentations/`.
- Secrets (e.g. `BASE_API_KEY`) live as **Worker secrets** (`wrangler secret put`) + `.dev.vars` locally, never as `VITE_` env vars. The frontend keeps only the public Worker URL (`VITE_<X>_WORKER_URL`).

### API Action Pattern

```typescript
export type ApiActionResult<T> = {
  success: boolean;
  message?: string;
  data?: T;
  error?: Error;
};
```

### TypeScript Action Organization

```typescript
// Static class pattern for modular organization
export class CheckInActions { static async checkIn(...): Promise<ApiActionResult<T>> {} }
export class RecipientActions { static async create(...): Promise<ApiActionResult<T>> {} }
export class StatsActions { static async getMonthly(...): Promise<ApiActionResult<T>> {} }
```

---

## 📚 Documentation Hub

| File | Purpose |
|------|---------|
| `SESSION.md` | Current session context, recent work, next steps |
| `README.md` | Project overview and tech stack |
| `src/api/domain/architecture/*.mermaid` | DB ERD, workflows, system architecture |
| `vite.config.ts` | Build config |

---

## 👤 Contributor Preferences

**Communication:** Direct, concise, with detailed reasoning when needed. Explain why, not just what. Teachable moments for TypeScript/Vue patterns.

**Use This:**
- Pinia for ALL state (Setup Store style — `defineStore` with `ref`/`computed`/functions)
- Native Vue lifecycle: `onMounted`, `onUnmounted`, `watch`, `watchEffect`, `computed`
- Component templates with the exact WebStorm-style `<!-- ∞∞∞ -->` / `// ∞∞∞` section dividers shown below
- Comment pattern: `// --- comment ---`
- TailwindCSS (no CSS-in-JS, no `<style scoped>` unless truly necessary)
- PrimeVue for tables/complex UI, Vue Router, Supabase, TypeScript strict mode
- `<script setup lang="ts">` — always, no Options API

**Avoid This:**
- Options API (`data()`, `methods:`, `computed:`, `watch:`)
- Anonymous/inline components
- CSS Modules, styled-components, scoped styles as default
- Prop drilling (use Pinia)
- Magic numbers/strings
- Deleting scaffolded files without permission
- Over-engineering, scope creep

## Scope Control (CRITICAL)

- Do exactly what the user asked for in the current instruction.
- Do not complete adjacent pieces, fill in assumed content, or turn a scaffold/container request into a full feature implementation.
- If the next step seems obvious but was not explicitly requested, ask before attempting it.
- When building UI incrementally, preserve the user's intended pace: create the requested shell, slot, wrapper, or single piece first, then wait for the next instruction.
- Do not add labels, sample data, hardcoded content, images, props, interactions, or layout behavior unless the user specifically asked for them.
- Do not start, restart, or attempt to start local dev servers, preview servers, browser sessions, or long-running watch processes unless the user explicitly asks for that exact action.

---

## 🎨 Code Style Guide (CRITICAL)

### Preferred Vue Component / Page Section Template

**ALL Vue components and pages MUST follow this WebStorm-style section scaffold unless the user provides a newer template. This supersedes older component/page examples below.**

```zsh
<!-- ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
    $BREADCRUMB_ROOT$: $BREADCRUMB_DIRECTORIES$
    > $COMPONENT_FILE_NAME$
∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞ -->
<script setup lang="ts">
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

// const props = defineProps<{
//  msg: string;
// }>();

// const { msg } = toRefs(props);

// OR

// const { msg } = defineProps<{
//  msg: string;
// }>();
</script>
<!-- ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
                        </>MARKUP</>
∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞ -->
<template>
  <h1 class="text-4xl text-center items-center py-56">
    $PAGE_NAME$ Page $END$
	</h1>
</template>
<!-- ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
                          STYLES
∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞ -->
<style scoped lang="postcss">
/* prettier-ignore */

</style>
<!-- ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞ -->
```

**Breadcrumb note:** Vue component/page scaffold breadcrumbs MUST be uppercase. Use `:` after the root folder, `>` between nested folders, and wrap long breadcrumbs by putting the file name on the next line with a leading `>`. Do not shorten, wrap, or alter the divider lines themselves. This does not apply to `index.ts` barrel files; barrel files keep the simpler index/barrel comment style.

**Breadcrumb example:**

```zsh
<!-- ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
    COMPONENTS: SHARED > BACKGROUNDS
    > LAYOUT_BACKGROUND_IMAGE.VUE
∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞ -->
```

**Replace:** `$BREADCRUMB_ROOT$` → root folder such as `COMPONENTS` or `PAGES`, `$BREADCRUMB_DIRECTORIES$` → uppercase directory chain, `$COMPONENT_FILE_NAME$` → uppercase snake-style file name, `$PAGE_NAME$` → PascalCase display name, `$END$` → final display suffix or remove it.

**Props note:** Prefer direct destructuring from `defineProps`. Use `const props = defineProps<...>()` with `toRefs(props)` only when the component needs a props object or multiple reactive prop refs.

**Page styling note:** Page files under `src/pages/` may keep page-specific scoped PostCSS styles while the page is being shaped. Extracted reusable components under `src/components/` should stay cleaner and more portable, with styling limited to the component's reusable responsibility.

**Extraction boundary note:** When building page-specific markup in `src/pages/`, add a short HTML comment directly above any block that is likely to be extracted later into `src/components/pages/`. This is required for pages so future extraction points stay obvious while the page is still being shaped. For components in general, add the same kind of comment only when a sub-block is clearly likely to become its own component later.

**Session file note:** Do not update `SESSION.md` during active build iterations. `SESSION.md` is updated only at the end of a session or when the user explicitly asks to capture session state. During a session, keep working context in conversation and final summaries instead.

### Long Tailwind Class Naming

When a Tailwind class list gets long enough to hurt template readability, move it into a clearly named `StyleClasses` constant using `twMerge(clsx(...))`. Use descriptive names that match the element or role, such as `imageStyleClasses`, `dropdownContainerStyleClasses`, `mainContainerStyleClasses`, `heroSectionStyleClasses`, or `bgImageOverlayStyleClasses`.

**Example:**

```zsh
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

const imageStyleClasses = twMerge(
  clsx(
    'h-8 w-8 cursor-pointer rounded-full object-cover ring-1',
    'ring-purple-500 transition-opacity duration-150 hover:opacity-80',
    'active:opacity-50 tablet:h-10 tablet:w-10',
  ),
);

const dropdownContainerStyleClasses = twMerge(
  clsx(
    'absolute right-0 top-12 z-50 flex w-80 max-w-[95vw]',
    'flex-col rounded-2xl bg-white',
    'px-6 py-4 text-gray-200 shadow-xl dark:bg-gray-900',
    'min-w-[18rem]',
  ),
);
```

In Vue templates, bind these constants with `:class="imageStyleClasses"` or `:class="dropdownContainerStyleClasses"` instead of leaving long class strings inline.

### Navbar Desktop Note

The desktop navbar should render brand on the left and action controls on the right. Do not render the scaffold `NavCTAButton` "Get Started" button in the navbar unless the user explicitly asks for a real CTA. Preserve `NavCTAButton.vue` as a scaffolded artifact, but use `DarkmodeToggleSwitch` in the navbar action area with `block phone-landscape:hidden` so the toggle is visible on portrait phone and tablet/desktop while hidden on phone/small-tablet landscape.

The reusable Tailwind v4 variant for that behavior lives in `src/app.css`:

```zsh
@custom-variant phone-landscape (@media (orientation: landscape) and (max-width: 1023px));
```

### Barrel Export Style

Use barrel exports only at intentional app boundaries. Root-level barrels collect and re-export assets, components, stores, utilities, and types so consuming files import from stable module boundaries instead of deep nested paths.

For `src/components/`, keep one root component barrel at `src/components/index.ts`. Do not add nested `index.ts` files inside component subdirectories; that creates too many barrels to maintain. New reusable components should be exported from the root component barrel with a clear section comment.

Do not add local barrel files inside `src/pages/`, page-specific directories, or `src/components/pages/pages-composables/`. Page files and page composables should import the exact file they need. The reason is navigation clarity: extra nested barrels create mod-file-style indirection, hide the real source file, and make a Vue app feel heavier than it needs to be.

**Examples:**

```zsh
export { default as NavBar } from './shared/navbar/NavBar.vue';
export { default as Footer } from './shared/footer/Footer.vue';
export { default as HomePage } from './home/home.page.vue';
```

Asset barrels MUST be grouped by source directory with comment headers. Runtime image exports should use Vite ImageTools `?format=webp` whenever the source image supports it. Keep Canva/high-quality source files as PNG/JPG assets, then export the optimized app import as WebP through the barrel.

**Asset barrel example:**

```zsh
/* Feature Images */
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
// feature-images assets->hero
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
export { default as FeatureHeroImage } from './feature-images/featureHeroImage.png?format=webp';
export { default as FeatureCardImage } from './feature-images/featureCardImage.png?format=webp';
// ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
```

### Pinia Store Template

**ALL stores MUST follow this exact Setup Store pattern:**

```typescript
//⚫️ ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
//                        $PATH$
//⚫️ ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
//                       IMPORTS
//⚫️ ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
//⚫️ ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞

export const use$STORE_NAME$Store = defineStore('$storeName$', () => {
  // ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
  // --- State ---
  // ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
  const value = ref<Type>(defaultValue);

  // ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
  // --- Getters ---
  // ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
  const derivedValue = computed(() => value.value);

  // ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
  // --- Actions ---
  // ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
  async function fetchData(): Promise<void> {
    // --- action logic ---
  }

  return { value, derivedValue, fetchData };
});
//⚫️ ∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞∞
```

**Replace:** `$STORE_NAME$` → PascalCase, `$storeName$` → camelCase store ID

---

### Comment Patterns

**Divider Rule (CRITICAL):** Do not generate or approximate `∞` divider lines from memory. Treat divider lines as fixed code. When adding or editing any comment scaffold in any file type, copy the exact divider line from the same file first. If the file has none, copy from the closest same-kind file. If still unclear, copy the exact scaffold from this `CLAUDE.md`. Before finalizing a diff, scan for shortened or wrapped divider lines and fix them.

```typescript
// --- Single line comment ---

// ---
// Multi-line comment
// for detailed explanations
// ---
```

**NEVER:** `/* block comments */` (except JSDoc), `//` without dashes

---

## Vue Lifecycle & Reactivity

**Use native Vue APIs directly — no wrappers needed.**

```typescript
import { ref, computed, watch, watchEffect, onMounted, onUnmounted } from 'vue';

// --- Reactive state ---
const count = ref(0);
const doubled = computed(() => count.value * 2);

// --- Lifecycle ---
onMounted(() => {
  // --- fetch data, setup subscriptions ---
});

onUnmounted(() => {
  // --- cleanup ---
});

// --- Watchers ---
watch(searchTerm, (newVal) => {
  if (newVal.length > 2) { performSearch(newVal); }
});

watchEffect(() => {
  // --- auto-tracks dependencies ---
  console.log(count.value);
});
```

---

## State Management (Pinia)

**Pinia for ALL shared/persistent state. Local component-only state uses `ref`/`computed` in `<script setup>`.**

### Persistent State

```typescript
import { defineStore } from 'pinia';
import { useLocalStorage } from '@vueuse/core'; // or pinia-plugin-persistedstate

export const useDarkModeStore = defineStore('darkMode', () => {
  // --- State (persisted) ---
  const isDark = useLocalStorage('darkMode', false);

  // --- Actions ---
  function toggle(): void {
    isDark.value = !isDark.value;
  }

  return { isDark, toggle };
});
```

### In Components

```typescript
// --- always destructure with storeToRefs for reactivity ---
import { storeToRefs } from 'pinia';
import { useDarkModeStore } from '@/lib/stores/dark-mode.store';

const darkModeStore = useDarkModeStore();
const { isDark } = storeToRefs(darkModeStore);
```

**Anti-patterns:**
```typescript
// ❌ WRONG — loses reactivity
const { isDark } = useDarkModeStore();

// ✅ CORRECT
const { isDark } = storeToRefs(useDarkModeStore());
```

---

## TypeScript Conventions

**Strict Mode:** `strict: true`, `noImplicitAny: true`, `strictNullChecks: true`

### Array Types

**Prefer `Array<T>` over `T[]` in new TypeScript code.** This keeps collection types visually explicit and easier to scan in complex object shapes.

```typescript
// ✅ CORRECT
type UserListProps = {
  users: Array<User>;
  selectedIds: Array<string>;
};

// ❌ WRONG
type UserListProps = {
  users: User[];
  selectedIds: string[];
};
```

### Props Pattern (CRITICAL)

**Prefer destructuring directly from `defineProps`. Use `const props = defineProps<...>()` with `toRefs(props)` only when the component needs a props object or multiple reactive prop refs. Never use `withDefaults`.**

```typescript
// ✅ CORRECT — Option 1: separate interface (complex props)
interface CardProps {
  title: string;
  variant?: 'primary' | 'secondary';
  count?: number;
}

const { title, variant = 'primary', count = 0 } = defineProps<CardProps>();

// ✅ CORRECT — Option 2: inline (simple props)
const { label, disabled = false } = defineProps<{
  label: string;
  disabled?: boolean;
}>();

// ✅ CORRECT — Option 3: when component needs props object or multiple reactive prop refs
const props = defineProps<CardProps>();
const { title, variant } = toRefs(props);

// ❌ WRONG — withDefaults
const props = withDefaults(defineProps<CardProps>(), { variant: 'primary' });
```

### Functions (Arrow Functions)

**Always use arrow functions. Never use `function` declarations in `<script setup>`.**

```typescript
// ✅ CORRECT
const handleClick = (): void => { router.push(path); };
const getTotal = (items: Array<CartItem>): number => items.reduce((sum, i) => sum + i.price, 0);

// ❌ WRONG
function handleClick(): void { router.push(path); }
```

### No Inline CSS (CRITICAL)

**Never use `:style={}` bindings. All styling must use one of:**
- Tailwind utility classes
- `twMerge(clsx(...))` for dynamic/conditional long class strings
- `app.css` via `@utility` for custom animations/utilities

```typescript
// ✅ CORRECT
const boxClass = twMerge(clsx('flex items-center', { 'bg-slate-900': isDark }));

// ❌ WRONG
:style="{ backgroundColor: isDark ? '#0f172a' : '#fff' }"
```

**Error Handling (MANDATORY):**

```typescript
// ✅ GOOD — typed catch
try {
  // --- code ---
} catch (error: unknown) {
  if (error instanceof Error) { console.error(error.message); }
  throw error;
}

// ❌ BAD — untyped catch
try {
  // --- code ---
} catch (error) {
  console.error(error);
}
```

**Never:** `any` type, type assertions (`as`) unless unavoidable, `@ts-ignore`

---

## 🚀 Commands

```bash
pm dev              # Dev server (localhost:5173)
pm build            # Production build → dist/
pm preview          # Preview production locally
```

**Note:** Use alias `pm` (not `pnpm`) for all package manager commands.

---

## 🧭 Agent Operating Notes

**Code Delivery:**
- Provide drop-in code respecting templates
- Cite file paths when recommending edits
- Replace ALL placeholders (`$COMPONENT_NAME$`, `$VIEW_NAME$`, `$PATH$`, `$STORE_NAME$`)
- Maintain `<!-- ⚫️ ∞∞∞ -->` / `//⚫️ ∞∞∞` dividers and `// --- comment ---` pattern
- Control flow: always use braces on `if`/`else`
- Prefer existing stack (Tailwind/PrimeVue/@vueuse/motion)
- SESSION.md only updated at task end after confirmation
- git commands only when interacting with git
- Summarize work with bulleted file paths

**Before Changes:**
- Read existing file first
- Ask before major refactors
- Never delete scaffolded files without permission
- Confirm scope before expanding

**CRITICAL:**
- Don't assume anything. Wait for user instructions.
- Respect "no code" rule = ANSWER ALL QUESTIONS FIRST, then DO NOT generate/modify code at all
- **ALWAYS end every response with all files touched — no inline comments, just paths:**
  - List every file modified, created, or deleted with relative paths
  - No descriptions, no line numbers, just the clean path list
- **When asking questions, ALWAYS use numbered bullets** so the user can respond by number
- Never use implicit `any` in callbacks: `(item: Type) => ...`
- If proposing plans/questions, STOP and wait for user response

**Validation:**
- Run `pm build`, `vue-tsc --noEmit` when feasible
- Check console errors, dark mode, responsive design
- Call out skipped validation

**Template Compliance:**
- ALWAYS use `<script setup lang="ts">` — never Options API
- ALWAYS use component/view templates with divider sections
- NEVER skip `//⚫️ ∞∞∞` dividers
- ALWAYS use `storeToRefs` when destructuring Pinia stores
- ALWAYS define stores with Setup Store (`defineStore('id', () => { ... })`)

**Anti-Patterns:**
❌ Options API | ❌ `storeToRefs` omitted on destructure | ❌ Skipping dividers | ❌ `any` type | ❌ Inline styles | ❌ Prop drilling | ❌ Deleting files | ❌ Scoped styles as default

---

## 🔒 Gemini CLI Protocol (Hard-Headed AI Guard)
- **STRICT INSTRUCTION:** Do not execute ANY command or modify ANY file without the user's explicit confirmation or instruction.
- **NO ASSUMPTIONS:** Never assume what the user wants to do next. Ask first.
- **WAIT:** Stop and wait for the user to say "Go", "Yes", or "Execute".
- **CONFIRMATION:** When proposing a plan, explicitly state: "Do I have your permission to proceed?" and WAIT for the answer.
- **VIOLATION:** Jumping ahead or acting autonomously is a critical failure.

---

**Last Updated:** May 5, 2026 | **Template:** `vuejs-frontend-template`

_Single source of truth for AI assistants. Keep updated as patterns evolve._
