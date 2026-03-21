/**
 * Extract TSX source blocks from recipe .md files into src/ directory.
 * Maps recipe IDs to src directory paths matching ShipSwift conventions.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const RECIPES = join(__dirname, 'recipes')
const SRC = join(__dirname, 'src')

// Map recipe-id → { dir, filename }
const MAP = {
  // Animation
  'animation-scroll-reveal':      { dir: 'animation', file: 'ScrollReveal.tsx' },
  'animation-shimmer':            { dir: 'animation', file: 'Shimmer.tsx' },
  'animation-page-transition':    { dir: 'animation', file: 'PageTransition.tsx' },
  'animation-typewriter':         { dir: 'animation', file: 'TypewriterText.tsx' },
  'animation-animated-dashboard': { dir: 'animation', file: 'AnimatedDashboard.tsx' },
  'animation-parallax':           { dir: 'animation', file: 'Parallax.tsx' },
  'animation-counter':            { dir: 'animation', file: 'AnimatedCounter.tsx' },
  'animation-gradient':           { dir: 'animation', file: 'AnimatedGradient.tsx' },
  'animation-float':              { dir: 'animation', file: 'Float.tsx' },
  // Chart
  'chart-simple-bar':             { dir: 'chart', file: 'SimpleBarChart.tsx' },
  'chart-recharts':               { dir: 'chart', file: 'RechartsWrapper.tsx' },
  'chart-line':                   { dir: 'chart', file: 'LineChart.tsx' },
  'chart-donut':                  { dir: 'chart', file: 'DonutChart.tsx' },
  'chart-gauge':                  { dir: 'chart', file: 'GaugeChart.tsx' },
  'chart-area':                   { dir: 'chart', file: 'AreaChart.tsx' },
  'chart-sparkline':              { dir: 'chart', file: 'Sparkline.tsx' },
  'chart-heatmap':                { dir: 'chart', file: 'ActivityHeatmap.tsx' },
  // Component — display
  'component-enhanced-card':      { dir: 'component/display', file: 'EnhancedCard.tsx' },
  'component-user-avatar':        { dir: 'component/display', file: 'UserAvatar.tsx' },
  'component-icons':              { dir: 'component/display', file: 'Icons.tsx' },
  'component-error-boundary':     { dir: 'component/display', file: 'ErrorBoundary.tsx' },
  'component-onboarding':         { dir: 'component/display', file: 'OnboardingFlow.tsx' },
  // Component — feedback
  'component-loading':            { dir: 'component/feedback', file: 'Loading.tsx' },
  'component-toast':              { dir: 'component/feedback', file: 'Toast.tsx' },
  // Component — input
  'component-enhanced-button':    { dir: 'component/input', file: 'EnhancedButton.tsx' },
  'component-enhanced-input':     { dir: 'component/input', file: 'EnhancedInput.tsx' },
  'component-modal':              { dir: 'component/input', file: 'Modal.tsx' },
  'component-drawer':             { dir: 'component/input', file: 'Drawer.tsx' },
  'component-faq-accordion':      { dir: 'component/input', file: 'FAQAccordion.tsx' },
  'component-tabs':               { dir: 'component/input', file: 'Tabs.tsx' },
  'component-stepper':            { dir: 'component/input', file: 'Stepper.tsx' },
  'component-floating-label':     { dir: 'component/input', file: 'FloatingLabelInput.tsx' },
  'component-language-switcher':  { dir: 'component/input', file: 'LanguageSwitcher.tsx' },
  'component-legal-consent-modal':{ dir: 'component/input', file: 'LegalConsentModal.tsx' },
  'component-protected-route':    { dir: 'component/input', file: 'ProtectedRoute.tsx' },
  'component-data-table':         { dir: 'component/input', file: 'DataTable.tsx' },
  'component-before-after-slider':{ dir: 'component/input', file: 'BeforeAfterSlider.tsx' },
  // Module
  'module-dashboard-layout':      { dir: 'module', file: 'DashboardLayout.tsx' },
  'module-header-footer':         { dir: 'module', file: 'HeaderFooter.tsx' },
  'module-auth-provider':         { dir: 'module', file: 'AuthProvider.tsx' },
  'module-locale-provider':       { dir: 'module', file: 'LocaleProvider.tsx' },
}

function extractSource(rawMd) {
  // Normalise line endings
  const md = rawMd.replace(/\r\n/g, '\n').replace(/\r/g, '\n')
  // Find blocks after "## Source"
  const sourceIdx = md.indexOf('## Source')
  const after = sourceIdx !== -1 ? md.slice(sourceIdx) : md
  // Match all ```tsx … ``` blocks
  const blocks = [...after.matchAll(/```tsx\n([\s\S]+?)```/g)]
  if (blocks.length === 0) return null
  // Prefer the largest block (the actual implementation, not the usage example)
  const largest = blocks.reduce((a, b) => (b[1].length > a[1].length ? b : a))
  return largest[1].trim()
}

let created = 0, skipped = 0

for (const [id, { dir, file }] of Object.entries(MAP)) {
  const mdPath = join(RECIPES, `${id}.md`)
  if (!existsSync(mdPath)) {
    console.log(`  SKIP  ${id}.md not found`)
    skipped++
    continue
  }
  const md = readFileSync(mdPath, 'utf8')
  const src = extractSource(md)
  if (!src) {
    console.log(`  SKIP  ${id}.md has no tsx source block`)
    skipped++
    continue
  }
  const outDir = join(SRC, dir)
  mkdirSync(outDir, { recursive: true })
  const outPath = join(outDir, file)
  writeFileSync(outPath, src + '\n', 'utf8')
  console.log(`  OK    src/${dir}/${file}`)
  created++
}

console.log(`\nDone: ${created} created, ${skipped} skipped`)
