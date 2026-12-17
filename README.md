# agentguard-web: website for AgentGuard by The Bot Club

Source for [agentguard.tech](https://agentguard.tech), the website and
documentation for AgentGuard by The Bot Club: local policy contracts and
compatibility telemetry for AI agent actions.

Built by **The Bot Club Pty Ltd** (ABN 99 695 980 226), Melbourne, Australia.
Group site: [thebot.club](https://thebot.club). Contact:
[support@thebot.club](mailto:support@thebot.club).

This repository holds the website only. The AgentGuard packages themselves are
published separately:

- npm: [`@the-bot-club/agentguard`](https://www.npmjs.com/package/@the-bot-club/agentguard)
- PyPI: [`agentguard-tech`](https://pypi.org/project/agentguard-tech/)

## Licensing

- **This website's code** is released under the MIT License (see `LICENSE`).
- **AgentGuard itself** (the npm and PyPI packages) is licensed under the
  Business Source License 1.1. That is a source-available licence, not an open
  source licence. The `LICENSE` file shipped in each package is authoritative;
  see [agentguard.tech/docs/#source](https://agentguard.tech/docs/#source).

## Stack

- Next.js 15 (App Router), React 19
- Plain CSS, with design tokens in `app/globals.css`
- Static export (`output: 'export'`), so the build is plain HTML, CSS and JS
- Node 24.20.0 and npm 11.19.0 (pinned in `package.json` and `.node-version`)

## Run locally

```bash
npm ci
npm run dev          # http://localhost:3000
```

## Checks

```bash
npm run check:claims # material-claim gate (see governance/)
npm test
npm run typecheck
npm run lint
```

## Build

```bash
npm run build        # static site in ./out
```

`out/` can be served from any static host. `npm run build:preview` also
rewrites asset paths to relative ones, for serving the build from a sub-path.

The live site is deployed to Cloudflare Pages from `main` by
`.github/workflows/deploy.yml`, after the checks above pass.

## Repository layout

- `app/`: pages and shared components
- `content/blog/`: blog posts in Markdown
- `public/`: favicon, `robots.txt`, `sitemap.xml`
- `governance/`: the claim registry snapshot and the list of pages whose
  public claims are checked by `npm run check:claims`
- `named-action-proof-*.txt`: evidence files, not stray artifacts. They were
  written to this repository by the AgentGuard broker during the named-action
  test described at [agentguard.tech/proof](https://agentguard.tech/proof/),
  and that page cites their paths and blob hashes. Please do not move, edit or
  delete them.

## Security

See [SECURITY.md](SECURITY.md) for how to report a vulnerability.

## Related

- [Tribunal](https://tribunal.dev): governance for coding agents, also from
  The Bot Club.
