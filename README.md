# IT Study Chapters

A multi-page Japanese–Vietnamese study site using native Web Components and
Node.js. Shared navigation is implemented once in `src/components/` and reused
by all nine chapter pages.

## Development

```sh
npm.cmd ci
npm.cmd run dev
```

Open the local URL printed in the terminal. The site root goes straight to
Chapter 1. The project uses native Web Components; Kuromoji is used for
Japanese Furigana on Chapter 2.

## Use on a phone

For a phone on the same trusted Wi-Fi network, start the development server so
it listens on the local network:

```powershell
npm.cmd run dev -- --host 0.0.0.0
```

Open the `http://...` network address printed by the server on the phone.
Allow Node.js through Windows Firewall only on a trusted private network if
Windows asks. Stop the server when finished; this is for local testing, not
public hosting.

## Production build

```sh
npm.cmd run build
npm.cmd run preview
```

The production build is written to `dist/`. `npm run preview` serves that
folder locally.

## Deploy to Cloudflare Workers

The existing `fe.*.workers.dev` address is a Cloudflare Worker. The
`wrangler.jsonc` configuration serves static files from `dist/`; do not set the
repository root or `public/` as the assets directory.

For a Git-connected Worker, configure:

- Build command: `npm ci && npm run build`
- Deploy command: `npx wrangler deploy`

Keep the Worker name as `fe` to retain the current `workers.dev` address. The
build must run before deployment so `/assets/...` URLs resolve from `dist/`.

## Deploy to Cloudflare Pages

Connect this GitHub repository using Cloudflare Pages Git integration. Configure
the project with:

- Framework preset: None
- Production branch: `main`
- Build command: `npm ci && npm run build`
- Build output directory: `dist`

After the first successful deployment, pushes to `main` are deployed
automatically. Cloudflare provides a `*.pages.dev` address; a custom domain is
optional.

## Project structure

- `pages/` contains the nine chapter pages.
- `src/components/` contains shared Web Components and navigation helpers.
- `src/styles/` contains shared navigation styles.
- `public/assets/` contains chapter-specific static assets.
- `scripts/` contains the development server and build scripts.

Use the `.cmd` commands above from PowerShell on Windows; use `npm` from
Command Prompt or other shells.
