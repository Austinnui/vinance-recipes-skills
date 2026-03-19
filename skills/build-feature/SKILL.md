---
name: build-feature
description: >
  Build a React/Next.js feature using Vinance Recipes. Use when the user says
  "build", "create", "add a feature", "I want a dashboard", "build auth flow",
  "create a landing page", "build an admin panel", or describes a multi-component
  feature they want to implement.
---

# Build Feature with Vinance Recipes

Build production-ready React/Next.js features by combining Vinance Recipes — complete, copy-paste-ready implementations covering animations, charts, UI components, and full-stack modules.

## Prerequisites Check

Before starting, verify the recipe server is available by calling `listRecipes`.

## Workflow

1. **Analyze the request**: Break down the feature into discrete components (UI, data, navigation, auth, layout).

2. **Search for recipes**: Use `searchRecipes` with relevant keywords. Try multiple search terms:
   - A landing page → `searchRecipes("scroll reveal")`, `searchRecipes("button")`, `searchRecipes("card")`
   - A dashboard → `searchRecipes("sidebar")`, `searchRecipes("chart")`, `searchRecipes("loading")`
   - An auth flow → `searchRecipes("auth")`, `searchRecipes("protected")`, `searchRecipes("input")`
   - A settings page → `searchRecipes("tabs")`, `searchRecipes("drawer")`, `searchRecipes("stepper")`
   - A data admin page → `searchRecipes("table")`, `searchRecipes("toast")`, `searchRecipes("loading")`

3. **Fetch full implementations**: Use `getRecipe` for each relevant recipe to get the complete source code, architecture notes, and integration checklist.

4. **Present an integration plan**: Before writing code, show the user:
   - Which recipes will be combined
   - How they connect together
   - What customisations are needed for their specific use case
   - What dependencies need to be installed

5. **Generate code**: Adapt the recipe patterns to the user's project structure. Combine multiple recipes where the feature spans multiple areas.

6. **Provide integration checklist**: List any required:
   - `npm install` commands
   - `next.config.js` changes (e.g. image domains)
   - `globals.css` additions (e.g. shimmer keyframe)
   - Context providers in `app/layout.tsx`

## Common Feature Combinations

| Feature | Recipes |
|---------|---------|
| Landing page | scroll-reveal + enhanced-button + enhanced-card + header-footer |
| Auth flow | enhanced-input + protected-route + auth-provider 🔒 |
| Dashboard | dashboard-layout + recharts 🔒 + loading + user-avatar |
| Internationalised app | locale-provider 🔒 + language-switcher |
| Data admin panel | dashboard-layout + data-table 🔒 + shimmer + toast |
| Onboarding wizard | onboarding + enhanced-button + progress (stepper) |
| Settings page | tabs + drawer + faq-accordion + enhanced-input |
| Legal gate | legal-consent-modal + auth-provider 🔒 |
| Interactive product page | before-after-slider 🔒 + tabs + toast |
| Animated marketing page | animated-dashboard 🔒 + typewriter + scroll-reveal |

> 🔒 Pro recipes require `VINANCE_API_KEY` in the MCP server environment.

## Guidelines

- Always search recipes before writing from scratch — a recipe likely exists
- Combine multiple recipes when the feature spans different areas
- Place component files in `frontend/components/`
- Use `@/components/` import alias throughout
- Keep pages in `app/` lightweight; extract logic into components and custom hooks
