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

If the tools are not available, run `npx vinance-recipes install` from your project root, then reload Cursor.

## Workflow

1. **Identify the component type**: Determine what the user needs:
   - **Animation**: scroll-reveal, page-transition, shimmer, typewriter, parallax, counter, gradient, float, animated-dashboard 🔒
   - **Chart**: simple-bar, line, donut, gauge, area, sparkline, heatmap, recharts 🔒
   - **UI Component**: enhanced-button, enhanced-card, enhanced-input, loading, protected-route, modal, user-avatar, language-switcher, icons, error-boundary, toast, onboarding, drawer, faq-accordion, tabs, stepper, floating-label, legal-consent-modal
   - **UI Component (Pro)**: data-table 🔒, before-after-slider 🔒
   - **Module**: dashboard-layout, header-footer
   - **Module (Pro)**: auth-provider 🔒, locale-provider 🔒

2. **Search for the recipe**: Use `searchRecipes` with the component name. Examples:
   - User says "add a gradient button" → `searchRecipes("button")`
   - User says "add shimmer loading" → `searchRecipes("shimmer")`
   - User says "I need a modal" → `searchRecipes("modal")`
   - User says "add a line chart" → `searchRecipes("chart")`
   - User says "add toast notification" → `searchRecipes("toast")`
   - User says "add a drawer" → `searchRecipes("drawer")`
   - User says "add an accordion" → `searchRecipes("accordion")`
   - User says "add tabs" → `searchRecipes("tabs")`
   - User says "add a data table" → `searchRecipes("table")`

3. **Fetch the full recipe**: Use `getRecipe` with the recipe ID to get:
   - Complete TypeScript source code
   - Props documentation
   - Usage examples
   - Any required setup (CSS keyframes, config changes, etc.)
   - For Pro recipes, pass `apiKey` if `VINANCE_API_KEY` is configured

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
- 🔒 Pro recipes require a `VINANCE_API_KEY` set in the MCP server environment
