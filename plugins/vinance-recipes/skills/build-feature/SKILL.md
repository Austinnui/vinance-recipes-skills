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

If the MCP tools are not available, read source files directly from `src/` and the catalog from `skills/catalog.md` — no server required.

## Workflow

1. **Browse the catalog**: Read `skills/catalog.md` to see all available components organised by category.

2. **Read the source**: For each relevant component, read the `.tsx` file directly from `src/`. For example:
   - Scroll animation → read `src/animation/ScrollReveal.tsx`
   - Line chart → read `src/chart/LineChart.tsx`
   - Dashboard layout → read `src/module/DashboardLayout.tsx`
   - Toast notifications → read `src/component/feedback/Toast.tsx`
   - Auth context → read `src/module/AuthProvider.tsx`

3. **Present an integration plan**: Before writing code, show the user:
   - Which components will be combined
   - How they connect together
   - What customisations are needed for their specific use case
   - What dependencies need to be installed

4. **Generate code**: Adapt the component patterns to the user's project structure. Combine multiple components when the feature spans several areas (e.g., a chart view with shimmer loading).

5. **Integration checklist**: List any required:
   - `npm install` commands
   - `next.config.js` changes (e.g. image domains)
   - `globals.css` additions (e.g. shimmer keyframe)
   - Context providers in `app/layout.tsx`

## With MCP Server (optional)

If the MCP server is running, you can also use:
- `searchRecipes("keyword")` — find recipes by keyword
- `getRecipe("recipe-id")` — fetch recipe with usage examples, props docs, and architecture notes

## Common Feature Combinations

| Feature | Components |
|---------|-----------|
| Landing page | `ScrollReveal` + `EnhancedButton` + `EnhancedCard` + `HeaderFooter` |
| Auth flow | `EnhancedInput` + `ProtectedRoute` + `AuthProvider` 🔒 |
| Dashboard | `DashboardLayout` + `LineChart`/`AreaChart` + `Loading` + `UserAvatar` |
| Internationalised app | `LocaleProvider` 🔒 + `LanguageSwitcher` |
| Data admin panel | `DashboardLayout` + `DataTable` 🔒 + `Shimmer` + `Toast` |
| Onboarding wizard | `OnboardingFlow` + `EnhancedButton` + `Stepper` |
| Settings page | `Tabs` + `Drawer` + `FAQAccordion` + `EnhancedInput` |
| Legal gate | `LegalConsentModal` + `AuthProvider` 🔒 |
| Interactive product page | `BeforeAfterSlider` 🔒 + `Tabs` + `Toast` |
| Animated marketing page | `AnimatedDashboard` 🔒 + `TypewriterText` + `ScrollReveal` |
| Analytics dashboard | `LineChart` + `AreaChart` + `DonutChart` + `ActivityHeatmap` |

> 🔒 Pro recipes require `VINANCE_API_KEY` when fetched via MCP server. Source is always available locally in `src/`.

## Guidelines

- Always check the catalog before writing from scratch — a component likely exists
- Combine multiple recipes when the feature spans different areas
- Copy `src/util/utils.ts` to `frontend/lib/utils.ts` if not already present
- Place component files in `frontend/components/`
- Use `@/components/` import alias throughout
- Keep pages in `app/` lightweight; extract logic into components and hooks
