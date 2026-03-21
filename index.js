#!/usr/bin/env node
/**
 * Vinance Recipes MCP Server  (ShipSwift-compatible)
 *
 * Exposes:
 *   Tools    — listRecipes, searchRecipes (full-text), getRecipe
 *   Resources — vinance-recipes://recipes/{id}  (one per recipe, markdown)
 *   Prompts   — explore-recipes, build-feature
 *
 * Transport:
 *   stdio (default)     — local Cursor integration
 *   HTTP (PORT env var) — PORT=3100 node index.js  → POST /mcp
 */

import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { z } from 'zod';

const __dirname = dirname(fileURLToPath(import.meta.url));
const RECIPES_DIR = join(__dirname, 'recipes');

// ─── Data ──────────────────────────────────────────────────────────────────

const { recipes } = await import('./recipes/catalog.js');

async function loadRecipeContent(id) {
  const safeId = id.replace(/[^a-z0-9-]/gi, '');
  const file = join(RECIPES_DIR, `${safeId}.md`);
  return readFile(file, 'utf-8').catch(
    () =>
      `# Recipe Not Found: ${id}\n\nAvailable IDs:\n${recipes.map((r) => `- \`${r.id}\``).join('\n')}`
  );
}

// Pre-load all recipe content at startup for full-text search
const recipeContentCache = new Map();
await Promise.all(
  recipes.map(async (r) => {
    recipeContentCache.set(r.id, await loadRecipeContent(r.id));
  })
);

// ─── Access control helpers ─────────────────────────────────────────────────

const VALID_API_KEY = process.env.VINANCE_API_KEY; // set by server operator

function isProUnlocked(requestKey) {
  if (!VALID_API_KEY) return true;         // no key configured → open access
  return requestKey && requestKey === VALID_API_KEY;
}

function proGateMessage(id) {
  const r = recipes.find((x) => x.id === id);
  return [
    `# ${r?.name ?? id} — Pro Recipe 🔒`,
    '',
    'This recipe is part of **Vinance Recipes Pro**.',
    '',
    '## To unlock:',
    '1. Get your API key at https://vinance-recipes.app/pro',
    '2. Add it to your MCP server config:',
    '```json',
    '{',
    '  "mcpServers": {',
    '    "vinance-recipes": {',
    '      "command": "node",',
    '      "args": ["index.js"],',
    '      "env": { "VINANCE_API_KEY": "your-key-here" }',
    '    }',
    '  }',
    '}',
    '```',
    '',
    '## What you get with Pro:',
    '- 12 additional recipes (data table, auth provider, locale provider, recharts, animated dashboard, before/after slider + more)',
    '- Early access to all new recipes',
    '- Priority support',
    '',
    '**Price: $89 one-time · Lifetime access · Unlimited projects**',
  ].join('\n');
}

// ─── Server factory ────────────────────────────────────────────────────────
// Each HTTP request gets a fresh server instance (stateless mode).
// stdio reuses one instance for the lifetime of the process.

function createServer() {
  const server = new McpServer({ name: 'vinance-recipes', version: '1.0.0' });

  // ── Tools ──────────────────────────────────────────────────────────────

  server.tool(
    'listRecipes',
    'List production-ready React/Next.js code recipes. Each recipe is a complete, copy-paste-ready implementation. Categories: animation, chart, component, module. Pro recipes are shown with a 🔒 badge.',
    {
      category: z
        .enum(['animation', 'chart', 'component', 'module', 'all'])
        .optional()
        .default('all')
        .describe("Filter by category. Default 'all'"),
    },
    async ({ category }) => {
      const filtered =
        category === 'all' ? recipes : recipes.filter((r) => r.category === category);
      const byCategory = {};
      for (const r of filtered) {
        if (!byCategory[r.category]) byCategory[r.category] = [];
        byCategory[r.category].push(r);
      }
      const freeCount = filtered.filter((r) => r.tier === 'free').length;
      const proCount  = filtered.filter((r) => r.tier === 'pro').length;
      const lines = [];
      for (const [cat, items] of Object.entries(byCategory)) {
        lines.push(`### ${cat.charAt(0).toUpperCase() + cat.slice(1)} (${items.length})`);
        for (const r of items) {
          const badge = r.tier === 'pro' ? ' 🔒 Pro' : '';
          lines.push(`- **${r.id}**${badge} — ${r.name}: ${r.description}`);
        }
        lines.push('');
      }
      const proNote = proCount > 0
        ? `\n> 🔒 **${proCount} Pro recipes** require an API key. See https://vinance-recipes.app/pro`
        : '';
      return {
        content: [
          {
            type: 'text',
            text: `## Vinance Recipes (${freeCount} free · ${proCount} pro)\n${proNote}\n\n${lines.join('\n')}`,
          },
        ],
      };
    }
  );

  server.tool(
    'searchRecipes',
    'Search recipes by keyword across titles, descriptions, tags, AND full source code. Works for any topic: button, card, chart, animation, toast, auth, modal, i18n, avatar, sidebar, etc.',
    {
      query: z.string().describe("Search keyword e.g. 'toast', 'chart', 'onboarding'"),
    },
    async ({ query }) => {
      const q = query.toLowerCase();
      const matched = recipes.filter((r) => {
        const content = recipeContentCache.get(r.id) || '';
        return (
          r.id.toLowerCase().includes(q) ||
          r.name.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.tags.some((t) => t.toLowerCase().includes(q)) ||
          content.toLowerCase().includes(q)
        );
      });
      const text =
        matched.length > 0
          ? matched.map((r) => `- **${r.id}**: ${r.name} — ${r.description}`).join('\n')
          : `No recipes found for "${query}". Try: button, card, chart, animation, modal, toast, auth, tabs, stepper, drawer.`;
      return {
        content: [
          {
            type: 'text',
            text: `## Search: "${query}" (${matched.length} matches)\n\n${text}`,
          },
        ],
      };
    }
  );

  server.tool(
    'getRecipe',
    'Get a recipe by ID. Returns complete, copy-paste-ready React/TSX source code with usage examples, props reference, and architecture notes. Module recipes may also include backend patterns. Pro recipes require VINANCE_API_KEY.',
    {
      id: z
        .string()
        .describe("Recipe ID e.g. 'component-enhanced-button', 'animation-shimmer'"),
      apiKey: z
        .string()
        .optional()
        .describe('Vinance Recipes Pro API key (required for pro-tier recipes)'),
    },
    async ({ id, apiKey }) => {
      const meta = recipes.find((r) => r.id === id);
      // Gate pro recipes
      if (meta?.tier === 'pro' && !isProUnlocked(apiKey)) {
        return { content: [{ type: 'text', text: proGateMessage(id) }] };
      }
      const content = recipeContentCache.get(id) || (await loadRecipeContent(id));
      return { content: [{ type: 'text', text: content }] };
    }
  );

  // ── Resources ─────────────────────────────────────────────────────────
  // Each recipe is also exposed as an MCP Resource so Cursor can index
  // and inject recipe content directly into AI context windows.

  for (const r of recipes) {
    const uri = `vinance-recipes://recipes/${r.id}`;
    const tierBadge = r.tier === 'pro' ? ' [Pro]' : '';
    server.resource(
      `recipe-${r.id}`,
      uri,
      {
        description: `${r.description}${tierBadge}`,
        mimeType: 'text/markdown',
      },
      async (resourceUri) => {
        // Resources don't carry auth headers, so pro recipes show the gate message
        const text = r.tier === 'pro' && !isProUnlocked(undefined)
          ? proGateMessage(r.id)
          : recipeContentCache.get(r.id) || (await loadRecipeContent(r.id));
        return {
          contents: [{ uri: resourceUri.href, mimeType: 'text/markdown', text }],
        };
      }
    );
  }

  // recipe-catalog — aggregate JSON resource listing all recipe metadata
  server.resource(
    'recipe-catalog',
    'vinance-recipes://recipes/catalog',
    {
      description: 'Complete list of all available Vinance Recipes (55 total: 45 free + 10 pro) with their metadata (id, name, description, tier, tags, category).',
      mimeType: 'application/json',
    },
    async (resourceUri) => {
      const catalog = recipes.map((r) => ({
        id: r.id,
        name: r.name,
        description: r.description,
        category: r.category,
        tier: r.tier,
        tags: r.tags,
      }));
      return {
        contents: [{ uri: resourceUri.href, mimeType: 'application/json', text: JSON.stringify(catalog, null, 2) }],
      };
    }
  );

  // ── Prompts ────────────────────────────────────────────────────────────
  // Registered MCP Prompts — triggered by Cursor with structured arguments.
  // Analogous to ShipSwift's explore-recipes and build-feature prompts.

  server.prompt(
    'explore-recipes',
    {
      projectType: z
        .string()
        .describe(
          "Brief description of the user's project, e.g. 'e-commerce dashboard' or 'social app'"
        ),
    },
    ({ projectType }) => ({
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text: [
              `Browse all available Vinance Recipes and give personalised recommendations for: **${projectType}**.`,
              '',
              'Steps:',
              '1. Call `listRecipes` to see the full catalog organised by category.',
              '2. Call `searchRecipes` for any specific topics relevant to the project.',
              '3. For each recommended recipe, call `getRecipe` to fetch the full source code.',
              '4. Present a tailored list of 3–6 recipes that would best suit this project type, with a short integration note for each.',
            ].join('\n'),
          },
        },
      ],
    })
  );

  server.prompt(
    'build-feature',
    {
      feature: z
        .string()
        .describe(
          "The feature to build, e.g. 'user authentication flow' or 'analytics dashboard'"
        ),
      framework: z
        .string()
        .optional()
        .describe('Target framework. Defaults to React/Next.js'),
    },
    ({ feature, framework = 'React/Next.js' }) => ({
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text: [
              `Build a **${feature}** feature for **${framework}** using Vinance Recipes.`,
              '',
              'Steps:',
              '1. Search for relevant recipes with `searchRecipes` (try multiple keywords).',
              '2. Fetch each relevant recipe with `getRecipe` to get complete source code.',
              '3. Present an integration plan: which recipes to combine, what customisations are needed, and which packages to install.',
              '4. Generate the full implementation, adapting recipe code to fit the project structure.',
              '',
              'Place component files in `frontend/components/` and import with the `@/components/` alias.',
            ].join('\n'),
          },
        },
      ],
    })
  );

  return server;
}

// ─── Transport ─────────────────────────────────────────────────────────────

const PORT = process.env.PORT;
const API_KEY = process.env.VINANCE_API_KEY;

if (PORT) {
  const { default: express } = await import('express');
  const { default: cors } = await import('cors');

  const app = express();
  app.use(cors());
  app.use(express.json());

  app.post('/mcp', async (req, res) => {
    if (API_KEY) {
      const auth = req.headers['authorization'] || '';
      if (auth !== `Bearer ${API_KEY}`) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }
    }
    const server = createServer();
    const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  });

  app.get('/health', (_req, res) =>
    res.json({ status: 'ok', recipes: recipes.length, mode: 'http' })
  );

  app.listen(Number(PORT), () => {
    console.error(`Vinance Recipes MCP  http://localhost:${PORT}/mcp`);
    console.error(`  ${recipes.length} recipes | Resources: ${recipes.length} | Prompts: 2 | Tools: 3`);
    if (API_KEY) console.error('  API key auth enabled');
  });
} else {
  const server = createServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}
