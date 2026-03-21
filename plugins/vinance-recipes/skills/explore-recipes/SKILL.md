---
name: explore-recipes
description: >
  Explore and browse available Vinance Recipes. Use when the user says
  "explore", "browse", "show recipes", "list components", "what's available",
  "what do you have", "show me all recipes", or wants to discover what
  components are in the library.
---

# Explore Vinance Recipes

Browse the full catalog of Vinance Recipes — 41 production-ready React/Next.js implementations covering animations, charts, UI components, and full-stack modules.

**Free tier:** 35 recipes · **Pro tier:** 6 recipes (API key required)

## Prerequisites Check

Before starting, verify the recipe server is available by calling `listRecipes`.

## Workflow

1. **List available recipes**: Read `skills/catalog.md` for the local catalog, or use the MCP tool `listRecipes` if the server is running. Present them organised by category:

   | Category | Free | Pro | Examples |
   |----------|------|-----|---------|
   | Animation | 8 | 1 | scroll-reveal, parallax, counter, gradient, float, typewriter, shimmer, page-transition · animated-dashboard (Pro) |
   | Chart | 7 | 1 | line, donut, gauge, area, sparkline, heatmap, simple-bar · recharts (Pro) |
   | Component | 18 | 2 | button, card, modal, toast, tabs, drawer, accordion, floating-label... · data-table (Pro), before-after-slider (Pro) |
   | Module | 2 | 2 | dashboard-layout, header-footer · auth-provider (Pro), locale-provider (Pro) |

2. **Filter by category** (optional): If the user is interested in a specific category, use `listRecipes` with the category filter, or `searchRecipes` with relevant keywords.

3. **Show recipe details**: When the user picks a recipe, use `getRecipe` to fetch the full implementation and present:
   - What the component does
   - Available props/variants
   - Key dependencies
   - A preview of the usage

4. **Suggest combinations**: Based on the user's project, recommend recipe combinations that work well together:
   - **Landing page**: scroll-reveal + enhanced-button + enhanced-card + header-footer
   - **Platform dashboard**: dashboard-layout + recharts + loading + user-avatar
   - **Auth flow**: auth-provider (Pro) + enhanced-input + protected-route
   - **i18n app**: locale-provider (Pro) + language-switcher
   - **Legal/compliance**: legal-consent-modal + auth-provider (Pro)
   - **Data-heavy admin**: data-table (Pro) + shimmer + dashboard-layout
   - **Interactive UI**: tabs + drawer + faq-accordion + toast

## Guidelines

- Present recipes in a scannable format (tables or bullet lists)
- Show the recipe ID alongside the name so users can reference it in `getRecipe`
- 🔒 Pro recipes require a `VINANCE_API_KEY` — pass it as `apiKey` in `getRecipe`
- When showing recipe details, highlight the available exports and props
