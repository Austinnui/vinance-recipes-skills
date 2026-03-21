# Vinance Recipes Skills

**Install once. Build React/Next.js apps with production-ready component recipes — right inside your AI coding tool.**

Vinance Recipes provides copy-paste-ready implementations for animations, charts, UI components, and full-stack modules (auth, i18n, dashboard layouts, data tables, onboarding, and more). This repository distributes Vinance Recipes as **Skills** for 30+ AI coding tools.

## Quick Start

### Step 1: Install Skills

```bash
npx skills add Austinnui/vinance-recipes-skills
```

One command. Works with Claude Code, Cursor, Codex, Copilot, Windsurf, Gemini, and 30+ more AI tools.

### Step 2: Connect the Recipe Server

Your AI tool needs MCP access to fetch Vinance Recipes. Pick your tool and run one command:

**Claude Code** (recommended — zero config):

```bash
claude mcp add --transport http vinance-recipes http://localhost:3100/mcp
```

**Other tools:**

| Tool | Setup |
|------|-------|
| **Gemini CLI** | `gemini mcp add --transport http vinance-recipes http://localhost:3100/mcp` |
| **Cursor** | Add `{"mcpServers":{"vinance-recipes":{"type":"streamableHttp","url":"http://localhost:3100/mcp"}}}` to `.cursor/mcp.json` |
| **VS Code Copilot** | Add `{"servers":{"vinance-recipes":{"type":"http","url":"http://localhost:3100/mcp"}}}` to `.vscode/mcp.json` |
| **Windsurf** | Add `{"mcpServers":{"vinance-recipes":{"serverUrl":"http://localhost:3100/mcp"}}}` to `~/.codeium/windsurf/mcp_config.json` |

Restart your AI tool after adding the server.

### Step 3: Start the Recipe Server

```bash
npx vinance-recipes install
```

Or run directly:

```bash
git clone https://github.com/Austinnui/vinance-recipes-skills.git
cd vinance-recipes-skills
npm install
npm start
```

### Step 4: Start Building

Try saying:
- `explore recipes` — browse the full catalog
- `show me animation components` — filter by category
- `build a dashboard with auth` — generate a complete feature

## What You Get

### Skills (AI Workflow Instructions)

| Skill | Triggers | What It Does |
|-------|----------|-------------|
| **build-feature** | "build", "create", "add a feature" | Searches recipes and generates a full integration plan |
| **add-component** | "add component", "add X view" | Finds the right recipe and integrates it into your project |
| **explore-recipes** | "explore", "browse", "show recipes" | Lists all available recipes organized by category |

### Recipe Server (MCP)

Once connected, your AI tool has access to:

- **`listRecipes`** — Browse all recipes, filter by category
- **`searchRecipes`** — Search by keyword across titles, descriptions, and code
- **`getRecipe`** — Get complete source code with usage examples and architecture docs

## Recipe Catalog

| Category | Count | Examples |
|----------|-------|---------|
| **Animation** | 9 | Parallax, Counter, Gradient, Float, Shimmer, Typewriter, Scroll Reveal, Page Transition |
| **Chart** | 8 | Line, Donut, Gauge, Area, Sparkline, Heatmap, Simple Bar, Recharts |
| **Component** | 20 | Button, Card, Input, Modal, Toast, Tabs, Drawer, Data Table, Onboarding... |
| **Module** | 4 | Dashboard Layout, Header & Footer, Auth Provider, Locale Provider |

**41 total · 35 free · 6 Pro**

## Vinance Recipes Pro

Most recipes are **free** and always available. A few advanced recipes require Vinance Recipes Pro:

- **Pro recipes**: Recharts, Animated Dashboard, Data Table, Before/After Slider, Auth Provider, Locale Provider
- **Price**: $89, one-time payment, lifetime access
- **Get it**: [hello@digitai.blue](mailto:hello@digitai.blue?subject=Vinance+Recipes+Pro)

After purchasing, set your API key:

```bash
# Add to ~/.zshrc or ~/.bashrc
export VINANCE_API_KEY=vr_live_xxxxx
```

Then restart your AI tool. The recipe server automatically picks up the key.

## Repository Structure

```
Austinnui/vinance-recipes-skills/
├── skills/                           # Cross-platform Skills (npx skills add)
│   ├── build-feature/SKILL.md
│   ├── add-component/SKILL.md
│   └── explore-recipes/SKILL.md
├── plugins/
│   └── vinance-recipes/
│       ├── .mcp.json                 # Auto-configures recipe server (Claude Code Plugin)
│       ├── .claude-plugin/
│       │   └── plugin.json
│       └── skills/
│           ├── build-feature/SKILL.md
│           ├── add-component/SKILL.md
│           └── explore-recipes/SKILL.md
├── recipes/                          # Recipe source files (.md)
├── index.js                          # MCP server (stdio + HTTP)
├── CLAUDE.md
└── README.md
```

## Links

- **GitHub**: [github.com/Austinnui/vinance-recipes-skills](https://github.com/Austinnui/vinance-recipes-skills)
- **Contact**: [hello@digitai.blue](mailto:hello@digitai.blue)

## License

MIT
