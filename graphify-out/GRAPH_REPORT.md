# Graph Report - pli-website  (2026-12-03)

## Corpus Check
- 73 files · ~20,316 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 5, .toml 2, .example 1)

## Summary
- 506 nodes · 789 edges · 43 communities (20 shown, 23 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `192e93b1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Home.tsx
- rust
- session.rs
- blocks.rs
- package.json
- compilerOptions
- Testing Laravel for Rust Applications
- Writing Laravel for Rust Applications
- LocationMap.tsx
- scripts
- tests/admin.rs
- cors.rs
- Laravel for Rust Application
- Inertia Frontend (React + TypeScript + Vite Plus)
- console/admin.rs
- listeners/mod.rs
- README.md
- main.rs
- testing.rs
- Authentication & Authorization
- Database, Models & Migrations
- Queues, Workflows, Events & Scheduling
- Form.tsx
- Validation & Typed Request Input
- AnyTransaction
- Channels
- Error.tsx
- SectionKey
- docs-path.sh
- CLAUDE.md
- pli-website
- sections.rs
- 2026_12_03_000000_create_content_tables.rs

## God Nodes (most connected - your core abstractions)
1. `Home()` - 16 edges
2. `Icon()` - 16 edges
3. `SectionKey` - 14 edges
4. `compilerOptions` - 13 edges
5. `User` - 12 edges
6. `scripts` - 11 edges
7. `AdminLayout()` - 10 edges
8. `admin()` - 10 edges
9. `@inertiajs/react` - 9 edges
10. `react` - 9 edges

## Surprising Connections (you probably didn't know these)
- `database()` --calls--> `content()`  [INFERRED]
  database/seeders/mod.rs → database/seeders/content.rs
- `LocationMap()` --calls--> `prefersReducedMotion()`  [EXTRACTED]
  resources/js/components/home/LocationMap.tsx → resources/js/components/home/motion.tsx
- `Home()` --calls--> `LocationMap()`  [EXTRACTED]
  resources/js/pages/Home.tsx → resources/js/components/home/LocationMap.tsx
- `Index()` --calls--> `AdminLayout()`  [EXTRACTED]
  resources/js/pages/Admin/Sections/Index.tsx → resources/js/layouts/AdminLayout.tsx
- `Form()` --calls--> `ContentFields()`  [EXTRACTED]
  resources/js/pages/Admin/Blocks/Form.tsx → resources/js/components/admin/ContentFields.tsx

## Import Cycles
- None detected.

## Communities (43 total, 23 thin omitted)

### Community 0 - "Home.tsx"
Cohesion: 0.07
Nodes (51): gsap, react, headingProps(), prefersReducedMotion(), SplitHeading(), useSiteMotion(), ProcessScene(), sceneLabels (+43 more)

### Community 1 - "rust"
Cohesion: 0.05
Nodes (40): concurrency, cancel-in-progress, group, CARGO_BUILD_BUILD_DIR, CARGO_INCREMENTAL, CARGO_TERM_COLOR, DATABASE_URL, POSTGRES_DB (+32 more)

### Community 2 - "session.rs"
Cohesion: 0.06
Nodes (12): configure(), create(), Sentry, create(), destroy(), Login, store(), show() (+4 more)

### Community 3 - "blocks.rs"
Cohesion: 0.10
Nodes (13): content(), Item, item(), sections(), SectionSeed, database(), BlockForm, create() (+5 more)

### Community 4 - "package.json"
Cohesion: 0.06
Nodes (45): dependencies, gsap@^3.15.1, @inertiajs/react@^3.8.0, @inertiajs/vite@^3.8.0, lenis@^1.3.30, motion@^14.14.0, react@^19.3.0, react-dom@^19.3.0 (+37 more)

### Community 5 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, jsx, module, moduleResolution, noEmit (+6 more)

### Community 6 - "Testing Laravel for Rust Applications"
Cohesion: 0.15
Nodes (12): 1. Feature Tests (HTTP), 2. Database, Factories & Seeders, 3. Faking Subsystems, 4. Testing Jobs, Listeners, and Scheduled Code Directly, Core Testing Philosophy, Endpoint Coverage Checklist, Jobs, Request Helpers (+4 more)

### Community 7 - "Writing Laravel for Rust Applications"
Cohesion: 0.18
Nodes (10): 1. Consult the Installed Framework Docs, 2. Code Philosophy & File Organization, 3. Resource-Oriented, Lean Handlers, 4. Organizing Scheduled Work & Background Jobs, 5. Queries, Security & Framework Idioms, Action Functions, Extract Sub-Resources Instead of Custom Verbs, Keep Handlers Thin (+2 more)

### Community 8 - "LocationMap.tsx"
Cohesion: 0.23
Nodes (10): leaflet@^1.9.4, leaflet, BuildingIcon(), directionsUrl(), FactoryIcon(), iconProps, LocationKey, LocationMap() (+2 more)

### Community 10 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, build:ssr, check, check:fix, dev, dev:queue, dev:server (+3 more)

### Community 11 - "tests/admin.rs"
Cohesion: 0.12
Nodes (15): routes(), admin(), an_admin_can_add_an_item_with_an_image(), an_admin_can_edit_a_section_heading(), an_admin_can_edit_and_delete_an_item(), an_admin_can_sign_in(), an_admin_sees_every_module(), fixed_modules_cannot_gain_or_lose_items() (+7 more)

### Community 14 - "Laravel for Rust Application"
Cohesion: 0.33
Nodes (5): Commands, Conventions, Laravel for Rust Application, Project Layout, Skills

### Community 15 - "Inertia Frontend (React + TypeScript + Vite Plus)"
Cohesion: 0.33
Nodes (5): Backend-to-Frontend Conventions, Inertia Frontend (React + TypeScript + Vite Plus), Layout, React, Inertia v3 & Tailwind v4 Conventions, Verification Commands

### Community 18 - "README.md"
Cohesion: 0.18
Nodes (9): 🔐 Admin area, 🧪 Development, ✨ Features, 🚀 Getting started, Installation, 📄 License, Prerequisites, 📁 Project structure (+1 more)

### Community 21 - "Authentication & Authorization"
Cohesion: 0.50
Nodes (3): Authentication, Authentication & Authorization, Authorization & Policies

### Community 22 - "Database, Models & Migrations"
Cohesion: 0.50
Nodes (3): Database, Models & Migrations, Migrations & Schema, Models & Relationships

### Community 23 - "Queues, Workflows, Events & Scheduling"
Cohesion: 0.50
Nodes (3): Choosing the Right Primitive, Critical Footguns & Conventions, Queues, Workflows, Events & Scheduling

### Community 24 - "Form.tsx"
Cohesion: 0.14
Nodes (26): @inertiajs/react, ContentFields(), FieldShell(), ImageField(), SubmitButton(), TextField(), Values, Field (+18 more)

### Community 30 - "SectionKey"
Cohesion: 0.12
Nodes (12): Block, Section, SectionKey, Brands, Contact, Facilities, Hero, Location (+4 more)

### Community 42 - "sections.rs"
Cohesion: 0.18
Nodes (8): discard(), PUBLIC_PREFIX, replace(), store(), EditSection, index(), show(), update()

## Knowledge Gaps
- **10 isolated node(s):** `pli-website`, `Hero`, `Numbers`, `Services`, `Process` (+5 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 188 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Home.tsx` to `Form.tsx`, `LocationMap.tsx`, `package.json`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **What connects `pli-website`, `Hero`, `Numbers` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Home.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07191961924907457 - nodes in this community are weakly interconnected._
- **Why does `@inertiajs/react` connect `Form.tsx` to `Home.tsx`, `package.json`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `rust` be split into smaller, more focused modules?**
  _Cohesion score 0.05365853658536585 - nodes in this community are weakly interconnected._
- **Should `session.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.06352941176470588 - nodes in this community are weakly interconnected._
- **Should `blocks.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.0962566844919786 - nodes in this community are weakly interconnected._