<p align="center">
  <img src="resources/images/pli/logo.png" alt="PLI logo" width="160">
</p>

<h1 align="center">PLI Website</h1>

<p align="center">
  The corporate website for PLI, a lubricants terminal and blending company. Visitors see the company's services and facilities; staff edit the content in an admin area.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Rust-Laravel%20for%20Rust-000000?logo=rust&logoColor=white" alt="Rust">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Inertia-v3-9553E9?logo=inertia&logoColor=white" alt="Inertia v3">
  <img src="https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4">
  <img src="https://img.shields.io/badge/GSAP-animations-88CE02?logo=greensock&logoColor=black" alt="GSAP">
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white" alt="PostgreSQL">
</p>

---

## ✨ Features

- 🏭 **Company homepage**: a single page with animated sections for the hero, key numbers, services, the terminal process, markets, facilities, partner brands, location and contact.
- 🚢 **Process story**: an animated walkthrough of the terminal, from tanker berthing to filling.
- 🗺️ **Location map**: an interactive map with pins for PLI's sites.
- 🛠️ **Content admin**: signed-in staff can edit every section's titles, text, links and images, and add, edit or remove the items inside each section.
- 🖼️ **Image uploads**: images are validated (up to 5 MB) and saved to the public disk. Replaced files are cleaned up automatically.
- 🔒 **Locked layouts**: the process steps, map pins and contact entries are tied to animations and coordinates, so editors can change them but can't add or remove them.
- ♿ **Reduced motion**: animations respect the visitor's `prefers-reduced-motion` setting.

## 🧰 Tech stack

| Layer | Technology |
| --- | --- |
| 🦀 Backend | [Laravel for Rust](https://laravel.com/rust/docs) |
| ⚛️ Frontend | React 19, TypeScript, Inertia v3 |
| 🎨 Styling | Tailwind CSS 4, GSAP |
| 🗄️ Database | PostgreSQL |
| ⚡ Tooling | Vite Plus, Cargo, npm |

## 📁 Project structure

```text
src/
├── app.rs                 # Application config, migrations, auth, middleware
├── routes/web.rs          # Public homepage and /admin routes
├── http/handlers/         # home, admin sessions, sections and blocks
├── models/                # User, Section and Block models
├── actions/images.rs      # Image storage for content uploads
└── console/admin.rs       # `admin:create` command
database/
├── migrations/            # Users, cache, jobs and content tables
└── seeders/content.rs     # Default homepage content
resources/js/
├── pages/Home.tsx         # Public homepage
├── pages/Admin/           # Login, section list/editor, block form
└── components/home/       # Process animation, location map, motion helpers
tests/                     # Feature tests for home, admin and API
```

## 🚀 Getting started

### Prerequisites

- 🦀 [Rust](https://rustup.rs/) (stable)
- 🟢 [Node.js](https://nodejs.org/) and npm
- 🐘 PostgreSQL

### Installation

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Create your environment file and set `DATABASE_URL` to point at your PostgreSQL database:

   ```bash
   cp .env.example .env
   ```

3. Generate an application key:

   ```bash
   cargo run -- key:generate
   ```

4. Run the migrations and load the default homepage content:

   ```bash
   cargo run -- migrate --seed
   ```

5. Create an admin user (you'll be asked for a name, email and password):

   ```bash
   cargo run -- admin:create
   ```

6. Start the web server, queue worker and Vite together:

   ```bash
   npm run dev
   ```

The site runs at **http://localhost:8000**, and the admin area is at **http://localhost:8000/admin**.

> 💡 If you have the `laravel` CLI installed, you can use `laravel <command>` instead of `cargo run -- <command>`.

## 🧪 Development

| Task | Command |
| --- | --- |
| ✅ Run tests | `cargo test` |
| 🔍 Lint Rust | `cargo clippy --all-targets` |
| 🧹 Format Rust | `cargo fmt` |
| 🔷 Typecheck frontend | `npm run types:check` |
| 🎯 Lint/format frontend | `npm run check` / `npm run check:fix` |
| 📦 Build assets | `npm run build` (or `npm run build:ssr` for SSR) |

## 🔐 Admin area

| Route | Purpose |
| --- | --- |
| `/admin/login` | Sign in |
| `/admin` | List all homepage sections |
| `/admin/sections/{key}` | Edit a section and its items |

Only users created with `admin:create` can sign in. There is no public registration.

## 📄 License

Released under the [MIT License](LICENSE.md).
