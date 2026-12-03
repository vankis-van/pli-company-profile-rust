# Graph Report - pli-website  (2026-12-03)

## Corpus Check
- 74 files · ~19,925 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 10 file(s) not represented in the graph (top: (none) 5, .toml 2, .example 1)

## Summary
- 501 nodes · 782 edges · 47 communities (22 shown, 25 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Home.tsx
- rust
- session.rs
- blocks.rs
- dependencies
- compilerOptions
- Testing Laravel for Rust Applications
- Writing Laravel for Rust Applications
- package.json
- devDependencies
- scripts
- tests/admin.rs
- cors.rs
- vite.config.ts
- Laravel for Rust Application
- Inertia Frontend (React + TypeScript + Vite Plus)
- inspire.rs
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
- web.rs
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
- `Index()` --calls--> `AdminLayout()`  [EXTRACTED]
  resources/js/pages/Admin/Sections/Index.tsx → resources/js/layouts/AdminLayout.tsx
- `Form()` --calls--> `ContentFields()`  [EXTRACTED]
  resources/js/pages/Admin/Blocks/Form.tsx → resources/js/components/admin/ContentFields.tsx
- `Show()` --calls--> `ContentFields()`  [EXTRACTED]
  resources/js/pages/Admin/Sections/Show.tsx → resources/js/components/admin/ContentFields.tsx
- `Form()` --calls--> `TextField()`  [EXTRACTED]
  resources/js/pages/Admin/Blocks/Form.tsx → resources/js/components/admin/ContentFields.tsx

## Import Cycles
- None detected.

## Communities (47 total, 25 thin omitted)

### Community 0 - "Home.tsx"
Cohesion: 0.06
Nodes (60): leaflet@^1.9.4, gsap, leaflet, react, BuildingIcon(), FactoryIcon(), iconProps, LocationKey (+52 more)

### Community 1 - "rust"
Cohesion: 0.05
Nodes (40): concurrency, cancel-in-progress, group, CARGO_BUILD_BUILD_DIR, CARGO_INCREMENTAL, CARGO_TERM_COLOR, DATABASE_URL, POSTGRES_DB (+32 more)

### Community 2 - "session.rs"
Cohesion: 0.06
Nodes (12): configure(), create(), Sentry, create(), destroy(), Login, store(), show() (+4 more)

### Community 3 - "blocks.rs"
Cohesion: 0.15
Nodes (12): content(), Item, item(), sections(), SectionSeed, database(), BlockForm, create() (+4 more)

### Community 4 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, gsap@^3.15.1, @inertiajs/react@^3.8.0, react@^19.3.0, react-dom@^19.3.0, tailwindcss@^4.3.3, @types/react@^19.3.0, @types/react-dom@^19.3.0 (+8 more)

### Community 5 - "compilerOptions"
Cohesion: 0.13
Nodes (14): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, isolatedModules, jsx, module, moduleResolution, noEmit (+6 more)

### Community 6 - "Testing Laravel for Rust Applications"
Cohesion: 0.15
Nodes (12): 1. Feature Tests (HTTP), 2. Database, Factories & Seeders, 3. Faking Subsystems, 4. Testing Jobs, Listeners, and Scheduled Code Directly, Core Testing Philosophy, Endpoint Coverage Checklist, Jobs, Request Helpers (+4 more)

### Community 7 - "Writing Laravel for Rust Applications"
Cohesion: 0.18
Nodes (10): 1. Consult the Installed Framework Docs, 2. Code Philosophy & File Organization, 3. Resource-Oriented, Lean Handlers, 4. Organizing Scheduled Work & Background Jobs, 5. Queries, Security & Framework Idioms, Action Functions, Extract Sub-Resources Instead of Custom Verbs, Keep Handlers Thin (+2 more)

### Community 8 - "package.json"
Cohesion: 0.18
Nodes (10): lenis@^1.3.30, motion@^14.14.0, engines, node, overrides, vite, private, type (+2 more)

### Community 9 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, concurrently@^10.0.6, laravel-vite-plugin@^3.2.0, nodemon@3.1.11, @types/leaflet@^1.9.23, @types/node@^22.13.5, concurrently, laravel-vite-plugin (+3 more)

### Community 10 - "scripts"
Cohesion: 0.18
Nodes (11): scripts, build, build:ssr, check, check:fix, dev, dev:queue, dev:server (+3 more)

### Community 11 - "tests/admin.rs"
Cohesion: 0.12
Nodes (15): routes(), admin(), an_admin_can_add_an_item_with_an_image(), an_admin_can_edit_a_section_heading(), an_admin_can_edit_and_delete_an_item(), an_admin_can_sign_in(), an_admin_sees_every_module(), fixed_modules_cannot_gain_or_lose_items() (+7 more)

### Community 13 - "vite.config.ts"
Cohesion: 0.22
Nodes (8): @inertiajs/vite@^3.8.0, @tailwindcss/vite@^4.3.3, @vitejs/plugin-react@^6.1.1, vite-plus@1.8.0, @inertiajs/vite, @tailwindcss/vite, vite-plus, @vitejs/plugin-react

### Community 14 - "Laravel for Rust Application"
Cohesion: 0.33
Nodes (5): Commands, Conventions, Laravel for Rust Application, Project Layout, Skills

### Community 15 - "Inertia Frontend (React + TypeScript + Vite Plus)"
Cohesion: 0.33
Nodes (5): Backend-to-Frontend Conventions, Inertia Frontend (React + TypeScript + Vite Plus), Layout, React, Inertia v3 & Tailwind v4 Conventions, Verification Commands

### Community 18 - "README.md"
Cohesion: 0.33
Nodes (5): About Laravel, Code of Conduct, Learning Laravel, License, Security Vulnerabilities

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 185 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Home.tsx` to `package.json`, `Form.tsx`, `dependencies`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **What connects `pli-website`, `Hero`, `Numbers` to the rest of the system?**
  _10 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Home.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.058496853017400964 - nodes in this community are weakly interconnected._
- **Why does `@inertiajs/react` connect `Form.tsx` to `package.json`, `Home.tsx`, `dependencies`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `rust` be split into smaller, more focused modules?**
  _Cohesion score 0.05365853658536585 - nodes in this community are weakly interconnected._
- **Should `session.rs` be split into smaller, more focused modules?**
  _Cohesion score 0.06352941176470588 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._