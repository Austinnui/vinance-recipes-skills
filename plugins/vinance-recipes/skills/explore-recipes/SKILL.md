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

Before starting, check if MCP tools are available by calling `listRecipes`.

If not available, read `skills/catalog.md` and source files from `src/` directly — no server required.

## Workflow

1. **Show the catalog**: Read `skills/catalog.md` and present components organised by category:

   | Category | Count | Examples |
   |----------|-------|---------|
   | Animation | 9 | Parallax, Counter, Gradient, Float, Shimmer, Typewriter, Scroll Reveal |
   | Chart | 8 | Line, Donut, Gauge, Area, Sparkline, Heatmap, Simple Bar |
   | Component | 20 | Button, Card, Modal, Toast, Tabs, Drawer, Data Table, Onboarding... |
   | Module | 4 | Dashboard Layout, Header & Footer, Auth Provider, Locale Provider |
   | Util | 1 | utils.ts (cn, formatNumber, formatDate, easeOutCubic, clamp) |

2. **Show details on request**: When the user picks a component, read the source file from `src/` and present:
   - What it does
   - Available props/variants
   - Key dependencies
   - A preview of the usage

3. **Filter by category** (optional): Use `listRecipes` with category filter or `searchRecipes` with keywords when the MCP server is running.

4. **Suggest combinations**: Based on the user's project, recommend components that work well together:
   - **Landing page**: `ScrollReveal` + `EnhancedButton` + `EnhancedCard` + `HeaderFooter`
   - **Platform dashboard**: `DashboardLayout` + `LineChart`/`AreaChart` + `Loading` + `UserAvatar`
   - **Auth flow**: `AuthProvider` 🔒 + `EnhancedInput` + `ProtectedRoute`
   - **i18n app**: `LocaleProvider` 🔒 + `LanguageSwitcher`
   - **Analytics dashboard**: `LineChart` + `AreaChart` + `DonutChart` + `ActivityHeatmap`
   - **Interactive UI**: `Tabs` + `Drawer` + `FAQAccordion` + `Toast`
   - **Data-heavy admin**: `DataTable` 🔒 + `Shimmer` + `DashboardLayout`

## Guidelines

- Present recipes in a scannable format (tables or bullet lists)
- Include the file path so the user can find it in `src/`
- All source is local under `src/` — no network required for free recipes
- 🔒 Pro recipes source is always available locally in `src/` regardless of API key
- When showing details, include the available exports and props
