# CLAUDE.md

## Project Overview
Vinance Recipes Skills + Plugin cross-platform distribution (public repo: Austinnui/vinance-recipes-skills).  
Provides AI coding tool integration for Vinance Recipes via Skills (npx) and Claude Code Plugin.

## Directory Structure

- `src/` — React/Next.js component source files (TypeScript)
  - `animation/` — Self-contained animation components (may depend on `util/` only)
  - `chart/` — Self-contained chart components (may depend on `util/` only)
  - `component/` — Self-contained UI components organised by category:
    - `display/` — Display components (EnhancedCard, UserAvatar, Icons, ErrorBoundary, OnboardingFlow)
    - `feedback/` — Feedback components (Loading, Toast)
    - `input/` — Input components (EnhancedButton, EnhancedInput, Modal, Drawer, Tabs, FAQAccordion, Stepper, DataTable...)
  - `module/` — Multi-file patterns (DashboardLayout, HeaderFooter, AuthProvider, LocaleProvider)
  - `util/` — Shared utilities (cn, formatNumber, formatDate, easeOutCubic, clamp)
- `skills/` — Cross-platform Skills (SKILL.md format, works with 30+ AI tools)
  - `catalog.md` — Component catalog with file paths and descriptions
  - `add-component/` — Reads source files from `src/` directly
  - `build-feature/`
  - `explore-recipes/`
- `plugins/vinance-recipes/` — Claude Code Plugin (auto-configures MCP + skills)
  - `.mcp.json` — MCP server auto-configuration
  - `.claude-plugin/plugin.json` — Plugin metadata
  - `skills/` — Plugin-bundled skills (mirrors top-level `skills/`)
- `recipes/` — Recipe documentation (.md) — includes usage, props, and source for the MCP server
- `index.js` — MCP server (stdio + HTTP transport)

## Development Constraints
- Public repo — all comments and docs in English
- Skills follow the `npx skills add` standard format
- Plugin follows Claude Code Plugin spec (.mcp.json + skills/)
- Each file in `src/animation/`, `src/chart/`, and `src/component/` must work without importing from other `src/` directories (except `util/`)
- `src/module/` may depend on `src/util/` and `src/component/`

## Dependency Rules
```
src/util        ← no dependencies
src/animation   ← src/util only
src/chart       ← src/util only
src/component   ← src/util only
src/module      ← src/util + src/component
```

## Naming Conventions
- Files use PascalCase matching the primary export: `EnhancedButton.tsx` exports `EnhancedButton`
- All components are TypeScript (.tsx or .ts)
- 🔒 = Pro tier recipe
