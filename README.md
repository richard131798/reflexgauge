# ReflexGauge

Measure visual reaction time in ms, click speed (CPS), aim speed, color vision, hearing age (8–20 kHz), number memory & typing speed free in 8 languages. Export your 6-axis Skill Passport PNG.

**Live Web App:** [https://reflexgauge.com/](https://reflexgauge.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://reflexgauge.com/mcp` (server card: `https://reflexgauge.com/mcp/server-card`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://reflexgauge.com/
