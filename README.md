# Links

[![CI](https://github.com/LucasVbr/links/actions/workflows/ci.yml/badge.svg)](https://github.com/LucasVbr/links/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

My personal links page, a small self-hosted alternative to Linktree.

**Live at [links.lucasvbr.dev](https://links.lucasvbr.dev)**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/preview-dark.jpg">
  <img src="docs/preview-light.jpg" alt="The links page: avatar, username and buttons to GitHub, LinkedIn and email" width="600">
</picture>

## Features

- Links, username and avatar come from a single JSON file, validated with Zod
- Light and dark themes: follows the system, with a button to switch
- Static: the page is rendered once, at build time, with its icons
- Description and Open Graph tags, for previews when the page is shared

## Stack

- [SvelteKit](https://svelte.dev/docs/kit) and Svelte 5, in TypeScript
- [Pastel](https://github.com/LucasVbr/pastel), my own design system, with Tailwind CSS 4
- Docker and nginx, deployed to my own server with [Dokploy](https://dokploy.com)

## Getting started

Requires [Bun](https://bun.sh).

```sh
git clone https://github.com/LucasVbr/links.git
cd links/apps/web
bun install
bun run dev
```

The page is then available at http://localhost:5173.

| Command          | Description                      |
| ---------------- | -------------------------------- |
| `bun run dev`    | Start the development server     |
| `bun run build`  | Build for production             |
| `bun run check`  | Check the types                  |
| `bun run lint`   | Check the formatting and linting |
| `bun run format` | Format the code                  |

## Make it yours

1. Edit [`user.data.json`](apps/web/src/lib/features/user/user.data.json) with your username, avatar and links.
2. If a link needs a new icon, pick one from [Lucide](https://lucide.dev/icons) and add it to [`icons.ts`](apps/web/src/lib/features/link/icons.ts).
3. Replace the address of the site in [`+page.svelte`](apps/web/src/routes/+page.svelte) and [`nginx.conf`](apps/web/nginx.conf), which also redirects its old address.

## Run it with Docker

```sh
docker build --target production -t links apps/web
docker run -p 3000:3000 links
```

The page is then available at http://localhost:3000. The CI builds and starts this same image on every pull request.

## License

[MIT](LICENSE) © [Lucàs Vabre](https://github.com/LucasVbr)
