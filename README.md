# Peck website

The marketing site for [Peck](https://apps.apple.com/app/id6760778069), built on [Tackl](https://github.com/12-Studio/Tackl) 5.2.1 (Next.js 16, SCSS modules, GSAP + Lenis) and published to Firebase Hosting as a static export.

## Run it

```bash
mise install          # Node 24 + bun, pinned in mise.toml
bun install
bun run dev           # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `bun run build` | Static export to `out/` |
| `bun run serve` | Serve `out/` on :3000 |
| `bun run lint` / `type-check` | Biome + Stylelint / TypeScript |
| `bun run test` | Playwright against the built export |

## Publish to Firebase Hosting

Production is [peck.kelvinharron.com](https://peck.kelvinharron.com/). Cloudflare manages a DNS-only CNAME from `peck` to `peck-9d692.web.app`. Firebase manages the certificate. Keep the GitHub Pages custom domain attached so old GitHub links continue to redirect.

Use a clean checkout of current main and Node 24. Sign in once with `npx firebase-tools@16.0.1 login` using an account with Hosting access to `peck-9d692`. Run `bun install --frozen-lockfile`, then `bun run deploy:hosting`. The command builds a fresh export and deploys only Hosting. Check the home page, `/privacy-policy.html`, `/sitemap.xml` and `/share.png` over HTTPS.

The existing GitHub Pages workflow does not publish to Firebase. Run the Hosting command after changes to the site merge. For rollback, use the release history on the Firebase Hosting dashboard.

## Where things live

- **Design tokens:** `src/theme/**`, mirrored from the iOS app's `DesignSystem.swift` (colours with dark mode, Fredoka + Nunito, radii, the app's spring curve). `bun run styles` regenerates `src/css/tokens.css`.
- **Type scale:** `src/css/tackl/_type.scss`
- **Page sections:** `src/components/Home/*`. Shared parts: `Mascot` (a port of `PeckMascot.swift`), `Phone`, `StoreBadges`, `Header`, `Footer`.
- **App screenshots:** `public/app/{name}-{light|dark}.webp`, from `peck-app-ios/prototype/PeckDay/screenshots`.
- **Privacy policies and `app-ads.txt`:** plain files in `public/`, served at the same URLs as before.

Tackl's conventions for agents are in `AGENTS.md`; its original README is in `docs/TACKL_README.md`.
