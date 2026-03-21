# Vinance Recipes Catalog

All source files are under `src/`. Each component is self-contained — copy the file(s) plus `src/util/utils.ts` into your project.

> **55 recipes** · 45 free · 10 Pro  
> Animation: 14 · Chart: 10 · Component: 21 · Module: 10

## Animation (`src/animation/`)

| Component | File | Description |
|-----------|------|-------------|
| Scroll Reveal | `ScrollReveal.tsx` | Intersection-observer scroll animations: fadeUp, fadeDown, fadeLeft, fadeRight, scale, blur |
| Page Transition | `PageTransition.tsx` | Route change loading bar with gradient progress and fade transition for Next |
| Shimmer Effect | `Shimmer.tsx` | Shimmer skeleton loading effect for placeholders |
| Animated Dashboard | `AnimatedDashboard.tsx` | 🔒 Pro — Self-animating marketing dashboard mockup with brand rankings, progressive SVG line chart, animated counter, and pulse animations |
| Typewriter Text | `Typewriter.tsx` | Types text character-by-character with blinking cursor |
| Parallax Scroll | `Parallax.tsx` | Multi-layer parallax scroll effect |
| Animated Counter | `Counter.tsx` | Counts up/down to a target number with easing |
| Animated Gradient | `Gradient.tsx` | Soft animated mesh/aurora gradient background |
| Float & Hover | `Float.tsx` | Smooth floating hover lift for cards and buttons |
| GlowSweep | `GlowSweep.tsx` | Animated glowing conic-gradient border that rotates around a card |
| LightSweep | `LightSweep.tsx` | Shimmer light that sweeps across a card on hover or in a loop |
| OrbitingLogos | `OrbitingLogos.tsx` | Icons / logos orbiting a central element in configurable circular rings |
| ScanningOverlay | `ScanningOverlay.tsx` | AI / QR scanning effect overlay with animated scan line, corner brackets, pulsing dot, and status text |
| ShakingIcon | `ShakingIcon.tsx` | Icon or button that shakes/wobbles on hover, click, or error |

## Chart (`src/chart/`)

| Component | File | Description |
|-----------|------|-------------|
| Simple Bar Chart | `SimpleBar.tsx` | Lightweight CSS-only bar chart with gradient fills |
| Recharts Chart | `Recharts.tsx` | 🔒 Pro — Generic chart wrapper for Line, Bar, and Pie charts using recharts with ResponsiveContainer |
| Line Chart | `Line.tsx` | Pure CSS/SVG line chart with animated draw-on-mount |
| Donut Chart | `Donut.tsx` | Interactive SVG donut/ring chart |
| Gauge Chart | `Gauge.tsx` | Semicircular gauge/speedometer chart |
| Area Chart | `Area.tsx` | SVG area chart with gradient fill and animated path draw |
| Sparkline | `Sparkline.tsx` | Compact inline sparkline for tables and dashboards |
| Activity Heatmap | `Heatmap.tsx` | GitHub-style contribution heatmap grid |
| RadarChart | `Radar.tsx` | Pure SVG radar / spider chart |
| ScatterChart | `Scatter.tsx` | Pure SVG scatter / bubble chart with multi-series support, hover tooltips, optional regression line, and Z-axis bubble sizing |

## Component — Display (`src/component/display/`)

| Component | File | Description |
|-----------|------|-------------|
| Enhanced Card | `EnhancedCard.tsx` | Card with default/glass/gradient/glow variants, optional 3D hover, mouse-tracking glow |
| User Avatar | `UserAvatar.tsx` | Avatar with 4 sizes (sm/md/lg/xl), round or square shape, and deterministic Unsplash fallback image keyed by username |
| Feature Icons | `Icons.tsx` | Product feature SVG icons organised by section color |
| Error Boundary | `ErrorBoundary.tsx` | React class component that catches rendering errors and shows a fallback or default "Something went wrong" screen |
| Onboarding Flow | `Onboarding.tsx` | Multi-step onboarding wizard with animated progress dots, slide transitions, skip button, and completion callback |
| MarkdownText | `MarkdownText.tsx` | Lightweight markdown renderer with zero dependencies |

## Component — Feedback (`src/component/feedback/`)

| Component | File | Description |
|-----------|------|-------------|
| Loading Components | `Loading.tsx` | LoadingSpinner (spinning ring), Skeleton (pulse block), and PageLoader (full-screen branded loader) |
| Toast Notification | `Toast.tsx` | Global toast/alert system via React context |

## Component — Input (`src/component/input/`)

| Component | File | Description |
|-----------|------|-------------|
| Enhanced Button | `EnhancedButton.tsx` | Multi-variant button (primary/secondary/ghost/gradient) with loading state, icon support, FAB, and IconButton |
| Enhanced Input | `EnhancedInput.tsx` | Input and Textarea with label, error, hint, left/right icon, and purple focus glow |
| Protected Route | `ProtectedRoute.tsx` | Auth-guarded route wrapper for Next |
| Modal | `Modal.tsx` | Accessible modal dialog with backdrop, title bar, X close button, and 4 size variants (sm/md/lg/xl) |
| Language Switcher | `LanguageSwitcher.tsx` | Globe-icon dropdown that reads/writes a locale cookie and reloads the page |
| Legal Consent Modal | `LegalConsentModal.tsx` | Full-screen consent gate with checkbox, privacy/terms links, API submission, and loading/error states |
| Drawer / Sheet | `Drawer.tsx` | Slide-in side panel (left/right) or bottom sheet with backdrop, Escape key support, body scroll lock, and aria attributes |
| FAQ Accordion | `FaqAccordion.tsx` | Animated expand/collapse accordion |
| Tabs | `Tabs.tsx` | Tab navigation with underline or pill variant, animated indicator, badge support, controlled/uncontrolled modes |
| Stepper | `Stepper.tsx` | Numeric increment/decrement stepper with min/max/step enforcement |
| Before / After Slider | `BeforeAfterSlider.tsx` | 🔒 Pro — Drag-to-compare slider for two images |
| Data Table | `DataTable.tsx` | 🔒 Pro — Sortable, paginated data table with type-safe column config, loading skeleton, empty state, and optional row click handler |
| Floating Label Input | `FloatingLabel.tsx` | Input with floating label that animates above the field on focus/fill |

## Module (`src/module/`)

Multi-file patterns. Each module is self-contained.

| Module | File | Description |
|--------|------|-------------|
| Dashboard Layout | `DashboardLayout.tsx` | Sidebar + main content layout |
| Header & Footer | `HeaderFooter.tsx` | Fixed header with scroll-hide, backdrop blur, mega-dropdowns, mobile menu |
| Auth Provider | `AuthProvider.tsx` | 🔒 Pro — React context provider that initialises auth from localStorage token on mount |
| Locale Provider | `LocaleProvider.tsx` | 🔒 Pro — Wraps next-intl ClientProvider with locale from cookie |
| ImageUpload | `ImageUpload.tsx` | Drag-and-drop image uploader with webcam capture (WebRTC), per-file progress bar, preview grid, and XHR upload |
| ChatView | `ChatView.tsx` | 🔒 Pro — Full-featured chat UI: message bubbles, AI typing indicator, SSE streaming, copy-to-clipboard, and auto-scroll |
| Paywall | `Paywall.tsx` | 🔒 Pro — Subscription paywall modal with Stripe Checkout, pricing tiers, restore purchase flow, and usePaywall hook |
| SettingsPage | `SettingsPage.tsx` | Full settings page with language switcher, dark mode toggle, notifications, share button, legal links, and sign out |
| BackgroundRemoval | `BackgroundRemoval.tsx` | 🔒 Pro — Remove image backgrounds via remove |
| TikTokPixel | `TiktokPixel.tsx` | 🔒 Pro — TikTok Pixel browser integration + server-side Events API |

## Utilities (`src/util/`)

| File | Description |
|------|-------------|
| `utils.ts` | cn(), formatNumber(), formatCurrency(), formatDate(), easeOutCubic(), clamp(), truncate() |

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
- All components are TypeScript (.tsx)
- 🔒 = Pro tier — requires `VINANCE_API_KEY` when fetched via MCP server
