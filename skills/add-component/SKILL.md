---
name: add-component
description: >
  Add a React/Next.js component from Vinance Recipes. Use when the user says
  "add component", "add a button", "add card", "add input", "add modal",
  "add a chart", "add animation", "I need a spinner", "add avatar", or wants
  any specific UI element.
---

# Add Component from Vinance Recipes

Add production-ready React/Next.js components using the Vinance Recipes catalog. Every recipe is a complete, copy-paste-ready implementation with full TypeScript source, usage examples, and integration notes.

## Prerequisites Check

Before starting, verify the recipe server is available by calling `listRecipes`.

If the tools are not available, add the MCP server to `.cursor/mcp.json`:
```json
{
  "mcpServers": {
    "vinance-recipes": {
      "command": "node",
      "args": ["c:/Users/lenovo/vinance-platform/recipes-server/index.js"]
    }
  }
}
```

## Workflow

1. **Identify the component type**: Determine what the user needs:
   - **Animation**: scroll-reveal, page-transition, shimmer, animated-dashboard
   - **Chart**: simple-bar, recharts (line/bar/pie)
   - **UI Component**: enhanced-button, enhanced-card, enhanced-input, loading, protected-route, modal, user-avatar, language-switcher, icons, error-boundary
   - **Module**: dashboard-layout, header-footer, auth-provider, locale-provider, legal-consent-modal

2. **Search for the recipe**: Use `searchRecipes` with the component name. Examples:
   - User says "add a gradient button" → `searchRecipes("button")`
   - User says "add shimmer loading" → `searchRecipes("shimmer")`
   - User says "I need a modal" → `searchRecipes("modal")`
   - User says "add a line chart" → `searchRecipes("chart")`

3. **Fetch the full recipe**: Use `getRecipe` with the recipe ID to get:
   - Complete TypeScript source code
   - Props documentation
   - Usage examples
   - Any required setup (CSS keyframes, config changes, etc.)

4. **Integrate into the project**: Adapt the recipe code to the project:
   - Place the file in `frontend/components/`
   - Match existing naming and import conventions
   - Connect to the user's data models or state
   - Apply any required globals.css or next.config.js changes

5. **Verify integration**: Check the recipe's dependencies section and ensure:
   - Required packages are installed
   - Required context providers are in place (e.g. `AuthProvider`, `LocaleProvider`)

## Guidelines

- Always use TypeScript — all recipes are `.tsx`
- Component files go in `frontend/components/`
- Import from `@/components/` using the Next.js path alias
- Prefer Tailwind utility classes; do not add custom CSS unless the recipe specifies it
- For dark UI, use the `[#0a0a0a]` background and `white/5`, `white/10` borders
