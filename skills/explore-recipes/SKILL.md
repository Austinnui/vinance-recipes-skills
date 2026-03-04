---
name: explore-recipes
description: >
  Explore and browse available Vinance Recipes. Use when the user says
  "explore", "browse", "show recipes", "list components", "what's available",
  "what do you have", "show me all recipes", or wants to discover what
  components are in the library.
---

# Explore Vinance Recipes

Browse the full catalog of Vinance Recipes — production-ready React/Next.js implementations covering animations, charts, UI components, and full-stack modules.

## Prerequisites Check

Before starting, verify the recipe server is available by calling `listRecipes`.

## Workflow

1. **List available recipes**: Use `listRecipes` to get the full catalog. Present them organised by category:

   | Category | Count | Examples |
   |----------|-------|---------|
   | Animation | 4 | scroll-reveal, page-transition, shimmer, animated-dashboard |
   | Chart | 2 | simple-bar, recharts |
   | Component | 11 | enhanced-button, enhanced-card, modal, user-avatar, icons... |
   | Module | 5 | dashboard-layout, header-footer, auth-provider, locale-provider... |

2. **Filter by category** (optional): If the user is interested in a specific category, use `listRecipes` with the category filter, or `searchRecipes` with relevant keywords.

3. **Show recipe details**: When the user picks a recipe, use `getRecipe` to fetch the full implementation and present:
   - What the component does
   - Available props/variants
   - Key dependencies
   - A preview of the usage

4. **Suggest combinations**: Based on the user's project, recommend recipe combinations that work well together:
   - **Landing page**: scroll-reveal + enhanced-button + enhanced-card + header-footer
   - **Platform dashboard**: dashboard-layout + recharts + loading + user-avatar
   - **Auth flow**: auth-provider + enhanced-input + protected-route
   - **i18n app**: locale-provider + language-switcher
   - **Legal/compliance**: legal-consent-modal + auth-provider

## Guidelines

- Present recipes in a scannable format (tables or bullet lists)
- Show the recipe ID alongside the name so users can reference it in `getRecipe`
- All 20 recipes are free — there is no Pro tier
- When showing recipe details, highlight the available exports and props
