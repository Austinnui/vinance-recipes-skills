#!/usr/bin/env node
/**
 * Vinance Recipes — installer
 *
 * Usage (as npm bin):
 *   npx vinance-recipes install          # install into current project
 *   npx vinance-recipes install ./myapp  # install into specified project
 *
 * Also called by `npx skills add` when the GitHub repo is published.
 *
 * What it does:
 *   1. Locates your project root (nearest package.json / .cursor / .git)
 *   2. Writes / merges .cursor/mcp.json  — registers the MCP server
 *   3. Copies skill files  →  .cursor/skills/vinance-recipes/
 *   4. Installs skills to  →  ~/.agents/skills/  (global, for npx skills add)
 */

import {
  readFileSync, writeFileSync, mkdirSync,
  copyFileSync, existsSync, readdirSync,
} from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PACKAGE_ROOT = resolve(__dirname, '..'); // recipes-server/

// ─── Helpers ───────────────────────────────────────────────────────────────

function readJSON(p) {
  try { return JSON.parse(readFileSync(p, 'utf8')); } catch { return null; }
}

function writeJSON(p, obj) {
  writeFileSync(p, JSON.stringify(obj, null, 2) + '\n');
}

function copyDir(src, dest) {
  if (!existsSync(src)) return [];
  mkdirSync(dest, { recursive: true });
  const copied = [];
  for (const entry of readdirSync(src, { withFileTypes: true })) {
    if (entry.isFile()) {
      copyFileSync(join(src, entry.name), join(dest, entry.name));
      copied.push(entry.name);
    }
  }
  return copied;
}

// ─── Args ─────────────────────────────────────────────────────────────────

const args = process.argv.slice(2);

if (args.includes('--version') || args.includes('-v')) {
  const pkg = readJSON(join(PACKAGE_ROOT, 'package.json'));
  console.log(pkg?.version ?? '1.0.0');
  process.exit(0);
}

if (args[0] && !['install', 'help', '--help'].includes(args[0])) {
  printHelp();
  process.exit(0);
}

if (args[0] === 'help' || args[0] === '--help') {
  printHelp();
  process.exit(0);
}

function printHelp() {
  console.log(`
Vinance Recipes MCP Server

Commands:
  install [dir]   Install into a project + global skills
  --version       Print version

Examples:
  npx vinance-recipes install
  npx vinance-recipes install ./my-project
`);
}

// ─── Find project root ─────────────────────────────────────────────────────

function findProjectRoot(startDir) {
  let dir = resolve(startDir);
  for (let i = 0; i < 8; i++) {
    if (existsSync(join(dir, 'package.json')) ||
        existsSync(join(dir, '.cursor')) ||
        existsSync(join(dir, '.git'))) {
      return dir;
    }
    const parent = dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return startDir;
}

const targetBase = args[1] ? resolve(args[1]) : process.cwd();
const projectRoot = findProjectRoot(targetBase);

console.log(`\n📦 Vinance Recipes Installer`);
console.log(`   Project root : ${projectRoot}`);
console.log(`   Package root : ${PACKAGE_ROOT}\n`);

// ─── 1. Write .cursor/mcp.json ─────────────────────────────────────────────

const cursorDir = join(projectRoot, '.cursor');
const mcpJsonPath = join(cursorDir, 'mcp.json');
mkdirSync(cursorDir, { recursive: true });

const mcpConfig = readJSON(mcpJsonPath) ?? { mcpServers: {} };
if (!mcpConfig.mcpServers) mcpConfig.mcpServers = {};

mcpConfig.mcpServers['vinance-recipes'] = {
  command: 'node',
  args: [join(PACKAGE_ROOT, 'index.js').replace(/\\/g, '/')],
};

writeJSON(mcpJsonPath, mcpConfig);
console.log(`   ✓  .cursor/mcp.json updated`);

// ─── 2. Copy skills → .cursor/skills/ (project-level) ─────────────────────

const skillsSrc = join(PACKAGE_ROOT, 'skills');
const projectSkillsDest = join(cursorDir, 'skills');
const skillDirs = existsSync(skillsSrc)
  ? readdirSync(skillsSrc, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)
  : [];

for (const skillName of skillDirs) {
  const dest = join(projectSkillsDest, skillName);
  copyDir(join(skillsSrc, skillName), dest);
  console.log(`   ✓  .cursor/skills/${skillName}/`);
}

// ─── 3. Copy skills → ~/.agents/skills/ (global, for `npx skills add`) ─────

const globalAgentsDir = join(homedir(), '.agents', 'skills');
const lockFilePath = join(homedir(), '.agents', '.skill-lock.json');

try {
  mkdirSync(globalAgentsDir, { recursive: true });

  const lock = readJSON(lockFilePath) ?? { version: 3, skills: {}, dismissed: {} };
  if (!lock.skills) lock.skills = {};

  const packageMeta = readJSON(join(PACKAGE_ROOT, 'package.json')) ?? {};
  const repoUrl = packageMeta.repository?.url ?? packageMeta.homepage ?? 'https://github.com/signerlabs/vinance-recipes-skills';

  for (const skillName of skillDirs) {
    const dest = join(globalAgentsDir, skillName);
    copyDir(join(skillsSrc, skillName), dest);

    lock.skills[skillName] = {
      source: 'signerlabs/vinance-recipes-skills',
      sourceType: 'github',
      sourceUrl: repoUrl,
      skillPath: `skills/${skillName}/SKILL.md`,
      installedAt: lock.skills[skillName]?.installedAt ?? new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    console.log(`   ✓  ~/.agents/skills/${skillName}/`);
  }

  writeJSON(lockFilePath, lock);
  console.log(`   ✓  ~/.agents/.skill-lock.json updated`);
} catch (err) {
  console.warn(`   ⚠  Could not write to ~/.agents/skills/ (${err.message})`);
}

// ─── Done ──────────────────────────────────────────────────────────────────

const recipeCount = (() => {
  try {
    const catalog = readFileSync(join(PACKAGE_ROOT, 'recipes', 'catalog.js'), 'utf8');
    return (catalog.match(/id: '/g) ?? []).length;
  } catch { return '31+'; }
})();

console.log(`
✅ Vinance Recipes installed successfully!

   Reload Cursor to activate the MCP server.
   Then ask: "explore recipes for my dashboard app"

   ${recipeCount} production-ready React/Next.js components ready.
   Docs: https://github.com/signerlabs/vinance-recipes-skills
`);
