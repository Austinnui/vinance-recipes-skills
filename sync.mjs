#!/usr/bin/env node
/**
 * sync.mjs — Vinance Recipes single-source-of-truth sync script.
 *
 * Run manually:   node sync.mjs
 * Run in CI:      node sync.mjs --ci   (exits 1 if anything changed, for PR checks)
 * Dry run:        node sync.mjs --dry
 *
 * Every derived file is regenerated from recipes/catalog.js.
 * When you add a new recipe to catalog.js (and create its .md + .tsx),
 * run this script and all docs, MCP descriptors, SKILL.md tables,
 * and the frontend landing-page stats update automatically.
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import { createRequire } from 'module'

const __dirname = dirname(fileURLToPath(import.meta.url))
const require   = createRequire(import.meta.url)

const DRY          = process.argv.includes('--dry')
const CI           = process.argv.includes('--ci')
// When running in GitHub Actions (Linux), skip the Windows Cursor cache paths
const IN_GH_ACTIONS = process.env.GITHUB_ACTIONS === 'true'

// ─── helpers ──────────────────────────────────────────────────────────────────

const changed = []

function write(rel, content) {
  const abs = join(__dirname, rel)
  const dir = dirname(abs)
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true })

  const current = existsSync(abs) ? readFileSync(abs, 'utf8') : null
  if (current === content) return  // nothing to do

  changed.push(rel)
  if (!DRY) writeFileSync(abs, content, 'utf8')
  console.log(`  ${DRY ? '[dry]' : 'wrote'} ${rel}`)
}

function read(rel) {
  return readFileSync(join(__dirname, rel), 'utf8')
}

function hdr(label) {
  console.log(`\n${'─'.repeat(50)}\n  ${label}\n${'─'.repeat(50)}`)
}

// ─── load catalog ─────────────────────────────────────────────────────────────

hdr('Loading recipes/catalog.js')
const { recipes, categories } = await import('./recipes/catalog.js')

const total    = recipes.length
const freeList = recipes.filter(r => r.tier === 'free')
const proList  = recipes.filter(r => r.tier === 'pro')
const free     = freeList.length
const pro      = proList.length

/** @param {string} cat */
const byCategory = cat => recipes.filter(r => r.category === cat)

const animCount     = byCategory('animation').length
const chartCount    = byCategory('chart').length
const componentCount= byCategory('component').length
const moduleCount   = byCategory('module').length

console.log(`  ${total} recipes  (${free} free · ${pro} pro)`)
console.log(`  animation=${animCount}  chart=${chartCount}  component=${componentCount}  module=${moduleCount}`)

// ─── 1. skills/catalog.md ─────────────────────────────────────────────────────

hdr('1/6  skills/catalog.md')

// Pull existing catalog.md to keep hand-written rows; we only update header counts
// and add/remove rows for recipes that appear/disappear from catalog.js.
// Strategy: keep existing prose, regenerate the per-category tables from catalog.js.

// We do a targeted replace: regenerate each | table | block for known categories.
// For simplicity we rewrite the stats line only if it exists, and add new recipe rows.

// Full regeneration approach – deterministic output:
const catalogMd = buildCatalogMd(recipes)
write('skills/catalog.md', catalogMd)

function buildCatalogMd(recipes) {
  const anim  = recipes.filter(r => r.category === 'animation')
  const chart = recipes.filter(r => r.category === 'chart')
  const comp  = recipes.filter(r => r.category === 'component')
  const mod   = recipes.filter(r => r.category === 'module')

  // Map recipe id → src path (best-effort)
  function srcPath(r) {
    const id = r.id
    if (id.startsWith('animation-'))  return `src/animation/${pascalCase(id.replace('animation-',''))}.tsx`
    if (id.startsWith('chart-'))      return `src/chart/${pascalCase(id.replace('chart-',''))}.tsx`
    if (id.startsWith('module-'))     return `src/module/${pascalCase(id.replace('module-',''))}.tsx`
    if (id.startsWith('component-'))  {
      // find actual file by scanning known subdirs
      const name = pascalCase(id.replace('component-',''))
      return `src/component/**/${name}.tsx`
    }
    return `src/${id}.tsx`
  }

  function row(r) {
    const pro  = r.tier === 'pro' ? ' 🔒 Pro —' : ''
    const name = r.name
    const file = srcPath(r)
    return `| ${name} | \`${file.split('/').pop()}\` |${pro} ${r.description.split('.')[0]} |`
  }

  const animRows  = anim.map(row).join('\n')
  const chartRows = chart.map(row).join('\n')

  // split component into display / feedback / input sub-tables
  const display  = comp.filter(r => !['component-loading','component-toast','component-enhanced-button','component-enhanced-input','component-modal','component-drawer','component-faq-accordion','component-tabs','component-stepper','component-floating-label','component-language-switcher','component-legal-consent-modal','component-protected-route','component-data-table','component-before-after-slider'].includes(r.id))
  const feedback = comp.filter(r => ['component-loading','component-toast'].includes(r.id))
  const input    = comp.filter(r => !display.includes(r) && !feedback.includes(r))

  const displayRows  = display.map(row).join('\n')
  const feedbackRows = feedback.map(row).join('\n')
  const inputRows    = input.map(row).join('\n')
  const modRows      = mod.map(row).join('\n')

  return `# Vinance Recipes Catalog

All source files are under \`src/\`. Each component is self-contained — copy the file(s) plus \`src/util/utils.ts\` into your project.

> **${total} recipes** · ${free} free · ${pro} Pro  
> Animation: ${anim.length} · Chart: ${chart.length} · Component: ${comp.length} · Module: ${mod.length}

## Animation (\`src/animation/\`)

| Component | File | Description |
|-----------|------|-------------|
${animRows}

## Chart (\`src/chart/\`)

| Component | File | Description |
|-----------|------|-------------|
${chartRows}

## Component — Display (\`src/component/display/\`)

| Component | File | Description |
|-----------|------|-------------|
${displayRows}

## Component — Feedback (\`src/component/feedback/\`)

| Component | File | Description |
|-----------|------|-------------|
${feedbackRows}

## Component — Input (\`src/component/input/\`)

| Component | File | Description |
|-----------|------|-------------|
${inputRows}

## Module (\`src/module/\`)

Multi-file patterns. Each module is self-contained.

| Module | File | Description |
|--------|------|-------------|
${modRows}

## Utilities (\`src/util/\`)

| File | Description |
|------|-------------|
| \`utils.ts\` | cn(), formatNumber(), formatCurrency(), formatDate(), easeOutCubic(), clamp(), truncate() |

## Dependency Rules

\`\`\`
src/util        ← no dependencies
src/animation   ← src/util only
src/chart       ← src/util only
src/component   ← src/util only
src/module      ← src/util + src/component
\`\`\`

## Naming Conventions

- Files use PascalCase matching the primary export: \`EnhancedButton.tsx\` exports \`EnhancedButton\`
- All components are TypeScript (.tsx)
- 🔒 = Pro tier — requires \`VINANCE_API_KEY\` when fetched via MCP server
`
}

// ─── 2. Cursor MCP resource descriptors ───────────────────────────────────────

hdr('2/6  Cursor MCP resource descriptors')

if (IN_GH_ACTIONS) {
  console.log('  (skipped — Cursor cache is a local Windows path, not present in CI)')
}

const CURSOR_RES = join(
  process.env.APPDATA || join(process.env.HOME || '', '.config'),
  '..', '.cursor', 'projects',
  // resolve the project hash from existing path
)

// Use the known Cursor cache path (project-specific, Windows-only)
const cursorResDir = 'C:\\Users\\lenovo\\.cursor\\projects\\c-Users-lenovo-vinance-platform\\mcps\\user-vinance-recipes\\resources'

if (!IN_GH_ACTIONS) {
  for (const r of recipes) {
    const file     = join(cursorResDir, `${r.id}.json`)
    const proLabel = r.tier === 'pro' ? '[Pro] ' : ''
    const descriptor = JSON.stringify({
      uri:         `vinance-recipes://recipes/${r.id}`,
      name:        r.name,
      description: `${proLabel}${r.description}`,
      mimeType:    'text/markdown',
    }, null, 2) + '\n'

    const current = existsSync(file) ? readFileSync(file, 'utf8') : null
    if (current === descriptor) continue
    changed.push(`cursor-mcp/${r.id}.json`)
    if (!DRY) writeFileSync(file, descriptor, 'utf8')
    console.log(`  ${DRY ? '[dry]' : 'wrote'} cursor-mcp/${r.id}.json`)
  }

  // Update the catalog descriptor
  const catalogDescriptor = JSON.stringify({
    uri:         'vinance-recipes://recipes/catalog',
    name:        'recipe-catalog',
    description: `Complete list of all available Vinance Recipes (${total} total: ${free} free + ${pro} pro) with their metadata (id, name, description, tier, tags, category).`,
    mimeType:    'application/json',
  }, null, 2) + '\n'
  const catalogDescFile  = join(cursorResDir, 'recipe-catalog.json')
  const curCatalogDesc   = existsSync(catalogDescFile) ? readFileSync(catalogDescFile, 'utf8') : null
  if (curCatalogDesc !== catalogDescriptor) {
    changed.push('cursor-mcp/recipe-catalog.json')
    if (!DRY) writeFileSync(catalogDescFile, catalogDescriptor, 'utf8')
    console.log(`  ${DRY ? '[dry]' : 'wrote'} cursor-mcp/recipe-catalog.json`)
  }
}

// ─── 3. listRecipes MCP tool descriptor ───────────────────────────────────────

hdr('3/6  Cursor MCP tool descriptor (listRecipes)')

if (!IN_GH_ACTIONS) {
  const toolDir = 'C:\\Users\\lenovo\\.cursor\\projects\\c-Users-lenovo-vinance-platform\\mcps\\user-vinance-recipes\\tools'
  const listRecipesTool = JSON.stringify({
    name: 'listRecipes',
    description: `List production-ready React/Next.js code recipes. Each recipe is a complete, copy-paste-ready implementation — not a tutorial. Covers animations (${animCount} total), charts (${chartCount} total), UI components (${componentCount} total), and full-stack modules (${moduleCount} total). Pro recipes are shown with a 🔒 badge. ${total} total: ${free} free, ${pro} pro.`,
    arguments: {
      type: 'object',
      properties: {
        category: {
          default: 'all',
          description: "Filter recipes by category. Defaults to 'all'.",
          type: 'string',
          enum: ['animation', 'chart', 'component', 'module', 'all'],
        },
      },
      $schema: 'http://json-schema.org/draft-07/schema#',
    },
  }, null, 2) + '\n'

  const listRecipesFile = join(toolDir, 'listRecipes.json')
  const curListRecipes  = existsSync(listRecipesFile) ? readFileSync(listRecipesFile, 'utf8') : null
  if (curListRecipes !== listRecipesTool) {
    changed.push('cursor-mcp/tools/listRecipes.json')
    if (!DRY) writeFileSync(listRecipesFile, listRecipesTool, 'utf8')
    console.log(`  ${DRY ? '[dry]' : 'wrote'} cursor-mcp/tools/listRecipes.json`)
  }
}

// ─── 4. index.js resource description string ──────────────────────────────────

hdr('4/6  index.js catalog resource description')

let indexJs = read('index.js')
const indexPattern = /description: 'Complete list of all available Vinance Recipes \(\d+ total: \d+ free \+ \d+ pro\)/
const indexReplacement = `description: 'Complete list of all available Vinance Recipes (${total} total: ${free} free + ${pro} pro)`
if (indexPattern.test(indexJs)) {
  const newIndexJs = indexJs.replace(indexPattern, indexReplacement)
  write('index.js', newIndexJs)
} else {
  console.log('  (no match found in index.js — skipping)')
}

// ─── 5. Frontend landing page stats ───────────────────────────────────────────

hdr('5/6  Frontend landing page (vinance-recipes/page.tsx)')

// The frontend lives in the monorepo (../frontend/), which only exists locally.
// In GitHub Actions the repo is just recipes-server — skip this step.
const frontendPath = '../frontend/app/vinance-recipes/page.tsx'

if (IN_GH_ACTIONS || !existsSync(join(__dirname, frontendPath))) {
  console.log('  (skipped — frontend is outside this repository)')
} else {
let frontendPage = read(frontendPath)

// Update STATS
frontendPage = frontendPage.replace(
  /const STATS = \{ total: \d+, free: \d+, pro: \d+ \}/,
  `const STATS = { total: ${total}, free: ${free}, pro: ${pro} }`
)

// Update CATEGORIES
const categoriesBlock =
`const CATEGORIES = [
  { name: 'Animation', count: ${animCount} },
  { name: 'Chart',     count: ${chartCount} },
  { name: 'Component', count: ${componentCount} },
  { name: 'Module',    count: ${moduleCount} },
]`
frontendPage = frontendPage.replace(
  /const CATEGORIES = \[[\s\S]*?\]/,
  categoriesBlock
)

// Update the listRecipes tool output in the Explore Recipes demo
// Find lines that start with: '> listRecipes()\nAnimation
const animExamples  = byCategory('animation').slice(0,4).map(r => r.id.replace('animation-','')).join(', ')
const chartExamples = byCategory('chart').slice(0,6).map(r => r.id.replace('chart-','')).join(', ')
const compExamples  = byCategory('component').slice(0,5).map(r => r.id.replace('component-','')).join(', ')
const modExamples   = byCategory('module').slice(0,5).map(r => r.id.replace('module-','')).join(', ')

const listRecipesOutput = `> listRecipes()\\nAnimation (${animCount})  ${animExamples}...\\nChart (${chartCount})      ${chartExamples}...\\nComponent (${componentCount}) ${compExamples}...\\nModule (${moduleCount})     ${modExamples}...`

frontendPage = frontendPage.replace(
  /> listRecipes\(\)\\nAnimation \(\d+\).*?Module \(\d+\)[^'"]*/,
  listRecipesOutput
)

// Update the result message
frontendPage = frontendPage.replace(
  /`\$\{STATS\.total\} recipes total\. \$\{STATS\.free\} free, \$\{STATS\.pro\} Pro\.\\nSay "add \[name\]" to get started\.`/,
  '`${STATS.total} recipes total. ${STATS.free} free, ${STATS.pro} Pro.\\nSay "add [name]" to get started.`'
)

write(frontendPath, frontendPage)
} // end frontend else

// ─── 6. README.md recipe counts ───────────────────────────────────────────────

hdr('6/6  README.md recipe counts')

let readme = read('README.md')

// Update badge / headline counts
readme = readme.replace(
  /\*\*\d+ production-ready[^*]+\*\*/,
  `**${total} production-ready React / Next.js components** (${free} free · ${pro} pro)`
)
// Update any "NN total" patterns in the docs
readme = readme.replace(/\b41 total\b|\b\d+ total\b(?=.*recipes)/g, `${total} total`)
readme = readme.replace(/\b35 free\b|\b\d+ free\b/g,  `${free} free`)
readme = readme.replace(/\(6 pro\)|\(\d+ pro\)/g, `(${pro} pro)`)

write('README.md', readme)

// ─── Summary ──────────────────────────────────────────────────────────────────

console.log(`\n${'─'.repeat(50)}`)
if (changed.length === 0) {
  console.log('  ✓  Everything already up to date.')
} else {
  console.log(`  ✓  ${changed.length} file(s) updated:`)
  for (const f of changed) console.log(`       • ${f}`)
}
console.log('─'.repeat(50))

if (CI && changed.length > 0) {
  console.error('\n  CI mode: derived files were out of sync. Run `node sync.mjs` and commit.\n')
  process.exit(1)
}

// ─── helpers ──────────────────────────────────────────────────────────────────

function pascalCase(str) {
  return str
    .split('-')
    .map(w => w[0].toUpperCase() + w.slice(1))
    .join('')
}
