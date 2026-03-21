---
name: add-component
description: >
  Add a React/Next.js component from Vinance Recipes. Use when the user says
  "add component", "add a button", "add card", "add input", "add modal",
  "add a chart", "add animation", "I need a spinner", "add avatar", or wants
  any specific UI element.
---

# Add Component from Vinance Recipes

Add production-ready React/Next.js components from Vinance Recipes. Every component is a complete, copy-paste-ready TypeScript implementation.

## Prerequisites Check

Before starting, check if MCP tools are available by calling `listRecipes`.

If not available, read source files directly from `src/` — all components work offline with no server required.

## Workflow

1. **Identify the component**: Read `skills/catalog.md` to find the right file. Common mappings:
   - "shimmer" / "skeleton loading" → `src/animation/Shimmer.tsx`
   - "scroll animation" → `src/animation/ScrollReveal.tsx`
   - "typewriter" → `src/animation/TypewriterText.tsx`
   - "parallax" → `src/animation/Parallax.tsx`
   - "counter animation" → `src/animation/AnimatedCounter.tsx`
   - "gradient background" → `src/animation/AnimatedGradient.tsx`
   - "line chart" → `src/chart/LineChart.tsx`
   - "donut chart" / "ring chart" → `src/chart/DonutChart.tsx`
   - "gauge" / "speedometer" → `src/chart/GaugeChart.tsx`
   - "area chart" → `src/chart/AreaChart.tsx`
   - "sparkline" → `src/chart/Sparkline.tsx`
   - "heatmap" / "activity grid" → `src/chart/ActivityHeatmap.tsx`
   - "button" → `src/component/input/EnhancedButton.tsx`
   - "card" → `src/component/display/EnhancedCard.tsx`
   - "modal" / "dialog" → `src/component/input/Modal.tsx`
   - "toast" / "notification" → `src/component/feedback/Toast.tsx`
   - "drawer" / "side panel" → `src/component/input/Drawer.tsx`
   - "tabs" → `src/component/input/Tabs.tsx`
   - "accordion" / "faq" → `src/component/input/FAQAccordion.tsx`
   - "data table" / "sortable table" → `src/component/input/DataTable.tsx` 🔒
   - "auth" / "login" → `src/module/AuthProvider.tsx` 🔒
   - "dashboard layout" / "sidebar" → `src/module/DashboardLayout.tsx`

2. **Read the source file**: Read the `.tsx` file from `src/`. The file contains the complete implementation.

3. **Integrate into the project**:
   - Copy the file(s) into `frontend/components/`
   - Also copy `src/util/utils.ts` to `frontend/lib/utils.ts` if not already present
   - Adapt naming, colors, and data models to match the project
   - Apply any required `globals.css` additions noted in `recipes/*.md`

4. **Verify**: Walk through any dependencies or setup steps needed.

## With MCP Server (optional)

If the MCP server is running (`npx vinance-recipes install`), you can also use:
- `searchRecipes("keyword")` — find recipes by keyword
- `getRecipe("recipe-id")` — fetch recipe with usage examples and props docs

## Guidelines

- All components are TypeScript `.tsx` — keep type safety
- Components in `src/animation/`, `src/chart/`, `src/component/` are each self-contained
- Modules in `src/module/` may depend on `src/component/` and `src/util/`
- Prefer Tailwind utility classes; do not add custom CSS unless the recipe specifies it
- 🔒 Pro recipes require `VINANCE_API_KEY` when using the MCP server
