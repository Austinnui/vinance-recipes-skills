# Vinance Recipes

> **ShipSwift for React/Next.js** — 31 production-ready components (25 free · 6 pro) delivered to your AI coding agent via MCP.

[![npm](https://img.shields.io/npm/v/vinance-recipes)](https://www.npmjs.com/package/vinance-recipes)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## What is this?

Vinance Recipes is an MCP (Model Context Protocol) server that gives AI coding agents like [Cursor](https://cursor.so) instant access to 31 complete, copy-paste-ready React / Next.js component implementations — animations, charts, UI modules, and full-stack patterns.

Inspired by [ShipSwift](https://shipswift.app) (the iOS/SwiftUI equivalent).

---

## Install in 10 seconds

```bash
npx skills add Austinnui/vinance-recipes-skills
```

Or via npx:

```bash
npx vinance-recipes install
```

Reload Cursor. Done.

---

## Usage

Once installed, just ask your AI:

```
"add a toast notification"
"build an auth flow with protected routes"
"explore recipes for my e-commerce dashboard"
"add a sortable data table"
```

---

## What's included

### Free (25 recipes)
| ID | Name | Category |
|----|------|----------|
| `animation-scroll-reveal` | Scroll Reveal | Animation |
| `animation-page-transition` | Page Transition | Animation |
| `animation-shimmer` | Shimmer Effect | Animation |
| `animation-typewriter` | Typewriter Text | Animation |
| `chart-simple-bar` | Simple Bar Chart | Chart |
| `component-enhanced-button` | Enhanced Button | Component |
| `component-enhanced-card` | Enhanced Card | Component |
| `component-enhanced-input` | Enhanced Input | Component |
| `component-loading` | Loading Components | Component |
| `component-protected-route` | Protected Route | Component |
| `component-modal` | Modal | Component |
| `component-user-avatar` | User Avatar | Component |
| `component-language-switcher` | Language Switcher | Component |
| `component-legal-consent-modal` | Legal Consent Modal | Component |
| `component-icons` | Feature Icons | Component |
| `component-error-boundary` | Error Boundary | Component |
| `component-toast` | Toast Notification | Component |
| `component-onboarding` | Onboarding Flow | Component |
| `component-drawer` | Drawer / Sheet | Component |
| `component-faq-accordion` | FAQ Accordion | Component |
| `component-tabs` | Tabs | Component |
| `component-stepper` | Stepper | Component |
| `component-floating-label` | Floating Label Input | Component |
| `module-dashboard-layout` | Dashboard Layout | Module |
| `module-header-footer` | Header & Footer | Module |

### Pro (6 recipes, API key required)
| ID | Name | Category |
|----|------|----------|
| `animation-animated-dashboard` | Animated Dashboard | Animation |
| `chart-recharts` | Recharts Chart | Chart |
| `component-data-table` | Data Table | Component |
| `component-before-after-slider` | Before/After Slider | Component |
| `module-auth-provider` | Auth Provider | Module |
| `module-locale-provider` | Locale Provider | Module |

Get Pro at https://vinance-recipes.app/pro — $89 one-time, lifetime access.

---

## MCP Tools

| Tool | Description |
|------|-------------|
| `listRecipes` | List all recipes by category (Free + Pro) |
| `searchRecipes` | Full-text search across titles, descriptions, tags, and source code |
| `getRecipe` | Get complete copy-paste-ready source code for a recipe |

## MCP Resources

Every recipe is also exposed as an MCP Resource at `vinance-recipes://recipes/{id}` — Cursor can index and inject them directly into context.

## MCP Prompts

- `explore-recipes` — personalised recipe recommendations for your project type
- `build-feature` — full implementation plan combining multiple recipes

## Skills

Three AI skills are installed globally in `~/.agents/skills/`:

| Skill | Trigger |
|-------|---------|
| `add-component` | "add a button", "add a modal" |
| `build-feature` | "build auth flow", "build dashboard" |
| `explore-recipes` | "explore recipes", "what components are available?" |

---

## HTTP mode (remote deployment)

```bash
PORT=3100 VINANCE_API_KEY=your-key node index.js
```

Then set the AI client to POST to `http://your-server:3100/mcp` with `Authorization: Bearer your-key`.

One-click deploy to [Railway](https://railway.app): just push this repo and set `VINANCE_API_KEY` in the environment variables.

---

## Manual Cursor setup

If you prefer to configure manually, add to `.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "vinance-recipes": {
      "command": "node",
      "args": ["/absolute/path/to/vinance-recipes-skills/index.js"]
    }
  }
}
```

---

## Requirements

- Node.js 18+
- Cursor with MCP support (or any MCP-compatible AI client)

---

## License

MIT © 2026
