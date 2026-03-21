# CLAUDE.md

## Project Overview
Vinance Recipes Skills + Plugin cross-platform distribution (public repo: Austinnui/vinance-recipes-skills). Provides AI coding tool integration for Vinance Recipes via Skills (npx) and Claude Code Plugin.

## Development Constraints
- Public repo — all comments and docs in English
- Skills follow the `npx skills add` standard format
- Plugin follows Claude Code Plugin spec (.mcp.json + skills/)
- Recipe Server endpoint: `http://localhost:3100/mcp` (self-hosted) or configure your own

## Directory Conventions
- `skills/` — Cross-platform Skills (SKILL.md format, works with 30+ AI tools)
- `plugins/vinance-recipes/` — Claude Code Plugin (auto-configures MCP + skills)
- `plugins/vinance-recipes/.mcp.json` — MCP server auto-configuration
- `plugins/vinance-recipes/skills/` — Plugin-bundled skills (mirrors top-level skills/)
