# Vinance Recipes Catalog

All source files are under `src/`. Each component is self-contained — copy the file(s) plus `src/util/utils.ts` into your project.

## Animation (`src/animation/`)

| Component | File | Description |
|-----------|------|-------------|
| ScrollReveal | `ScrollReveal.tsx` | Intersection-observer scroll animations: fadeUp, fadeDown, fadeLeft, fadeRight, scale, blur. Includes StaggerReveal |
| Shimmer | `Shimmer.tsx` | Shimmer skeleton loading effect. Includes ShimmerWrapper, TextSkeleton, CardSkeleton, AvatarSkeleton |
| PageTransition | `PageTransition.tsx` | Route change loading bar with gradient progress for Next.js App Router |
| TypewriterText | `TypewriterText.tsx` | Character-by-character typing animation with blinking cursor, cycles through strings |
| AnimatedDashboard | `AnimatedDashboard.tsx` | 🔒 Pro — self-animating marketing dashboard mockup with brand rankings and SVG line chart |
| Parallax | `Parallax.tsx` | Multi-layer parallax scroll. Configurable speed multiplier and direction |
| AnimatedCounter | `AnimatedCounter.tsx` | Count up/down to target with easing. Triggers on scroll into view |
| AnimatedGradient | `AnimatedGradient.tsx` | Soft animated mesh/aurora gradient background. Pure CSS + React |
| Float | `Float.tsx` | Floating hover lift for cards. Includes FloatCard, HoverScale, PulseRing |

## Chart (`src/chart/`)

| Component | File | Description |
|-----------|------|-------------|
| SimpleBarChart | `SimpleBarChart.tsx` | Lightweight CSS-only bar chart with gradient fills. No library required |
| RechartsWrapper | `RechartsWrapper.tsx` | 🔒 Pro — Generic chart wrapper for Line, Bar, and Pie charts using recharts |
| LineChart | `LineChart.tsx` | Pure SVG line chart with animated draw-on-mount. No library required |
| DonutChart | `DonutChart.tsx` | Interactive SVG donut/ring chart. Click-to-highlight segment, animated draw |
| GaugeChart | `GaugeChart.tsx` | Semicircular gauge/speedometer with animated needle and color zones |
| AreaChart | `AreaChart.tsx` | SVG area chart with gradient fill and animated path draw |
| Sparkline | `Sparkline.tsx` | Compact inline sparkline for tables and dashboards. Line and bar variants |
| ActivityHeatmap | `ActivityHeatmap.tsx` | GitHub-style 52-week contribution heatmap grid with tooltips |

## Component — Display (`src/component/display/`)

| Component | File | Description |
|-----------|------|-------------|
| EnhancedCard | `EnhancedCard.tsx` | Card with default/glass/gradient/glow variants, optional 3D hover, mouse-tracking glow |
| UserAvatar | `UserAvatar.tsx` | Avatar with 4 sizes, round or square shape, deterministic fallback image |
| Icons | `Icons.tsx` | Product feature SVG icons organised by section color |
| ErrorBoundary | `ErrorBoundary.tsx` | React class component for rendering errors with fallback screen |
| OnboardingFlow | `OnboardingFlow.tsx` | Multi-step onboarding wizard with animated progress dots and slide transitions |
| MarkdownText | `MarkdownText.tsx` | Lightweight zero-dep markdown renderer. Includes ThinkingIndicator AI typing animation |

## Component — Feedback (`src/component/feedback/`)

| Component | File | Description |
|-----------|------|-------------|
| Loading | `Loading.tsx` | LoadingSpinner (spinning ring), Skeleton (pulse), PageLoader (full-screen branded) |
| Toast | `Toast.tsx` | Global toast/alert system via React context. 4 types: success, error, warning, info |

## Component — Input (`src/component/input/`)

| Component | File | Description |
|-----------|------|-------------|
| EnhancedButton | `EnhancedButton.tsx` | Multi-variant button (primary/secondary/ghost/gradient) with loading state, icon support, FAB |
| EnhancedInput | `EnhancedInput.tsx` | Input and Textarea with label, error, hint, left/right icon, purple focus glow |
| Modal | `Modal.tsx` | Accessible modal dialog with backdrop and 4 size variants (sm/md/lg/xl) |
| Drawer | `Drawer.tsx` | Slide-in side panel or bottom sheet with backdrop and Escape key support |
| FAQAccordion | `FAQAccordion.tsx` | Animated expand/collapse accordion. Single or multi-open mode |
| Tabs | `Tabs.tsx` | Tab navigation with underline or pill variant and animated indicator |
| Stepper | `Stepper.tsx` | Numeric increment/decrement stepper with min/max/step enforcement |
| FloatingLabelInput | `FloatingLabelInput.tsx` | Input with floating label that animates above the field on focus/fill |
| LanguageSwitcher | `LanguageSwitcher.tsx` | Globe-icon dropdown that reads/writes a locale cookie and reloads the page |
| LegalConsentModal | `LegalConsentModal.tsx` | Full-screen consent gate with checkbox, privacy/terms links, API submission |
| ProtectedRoute | `ProtectedRoute.tsx` | Auth-guarded route wrapper for Next.js — redirects to login if unauthenticated |
| DataTable | `DataTable.tsx` | 🔒 Pro — Sortable, paginated data table with type-safe column config and row click |
| BeforeAfterSlider | `BeforeAfterSlider.tsx` | 🔒 Pro — Drag-to-compare slider for two images. Mouse, touch, and keyboard support |

## Module (`src/module/`)

Multi-file patterns. Each module is self-contained.

| Module | File | Description |
|--------|------|-------------|
| DashboardLayout | `DashboardLayout.tsx` | Sidebar + main content layout with grouped nav sections, active state, user avatar |
| HeaderFooter | `HeaderFooter.tsx` | Fixed header with scroll-hide, backdrop blur, mega-dropdowns. Grid footer |
| ImageUpload | `ImageUpload.tsx` | Drag-and-drop uploader with webcam capture (WebRTC), progress, and preview grid |
| ChatView | `ChatView.tsx` | 🔒 Pro — Full chat UI: bubbles, typing indicator, SSE streaming, copy-to-clipboard |
| Paywall | `Paywall.tsx` | 🔒 Pro — Subscription paywall with Stripe Checkout, pricing tiers, usePaywall hook |
| AuthProvider | `AuthProvider.tsx` | 🔒 Pro — React context provider initialising auth from localStorage token on mount |
| LocaleProvider | `LocaleProvider.tsx` | 🔒 Pro — Wraps next-intl ClientProvider with locale from cookie. Zero-flash detection |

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
