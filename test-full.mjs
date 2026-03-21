/**
 * Vinance Recipes ??Full Integration Test
 * Tests: stdio protocol, HTTP mode, Pro gating, install script, Cursor config
 */
import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = __dirname;

let passed = 0, failed = 0;

function ok(label)    { console.log(`  PASS  ${label}`); passed++; }
function fail(label)  { console.log(`  FAIL  ${label}`); failed++; }
function warn(label)  { console.log(`  WARN  ${label}`); }
function hdr(n, label){ console.log(`\n${'?'.repeat(55)}\n  ${n}. ${label}\n${'?'.repeat(55)}`); }
function sub(label)   { console.log(`  ....  ${label}`); }

// ??? Stdio helper ????????????????????????????????????????????????????????????
function startServer(env = {}) {
  const proc = spawn('node', [join(ROOT, 'index.js')], {
    stdio: ['pipe', 'pipe', 'pipe'],
    env: { ...process.env, ...env },
  });
  proc.stderr.on('data', () => {});
  let buf = '';
  const pending = new Map();
  proc.stdout.on('data', (chunk) => {
    buf += chunk.toString();
    const lines = buf.split('\n'); buf = lines.pop();
    for (const line of lines) {
      if (!line.trim()) continue;
      try {
        const msg = JSON.parse(line);
        const res = pending.get(msg.id);
        if (res) { pending.delete(msg.id); res(msg); }
      } catch {}
    }
  });
  let id = 0;
  const send = (method, params = {}) => new Promise(resolve => {
    const curId = ++id;
    pending.set(curId, resolve);
    proc.stdin.write(JSON.stringify({ jsonrpc: '2.0', id: curId, method, params }) + '\n');
  });
  const init = () => send('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'full-test', version: '1.0' },
  });
  return { proc, send, init };
}

// ????????????????????????????????????????????????????????
hdr(1, 'Server startup & capabilities');
// ????????????????????????????????????????????????????????
{
  const { proc, send, init } = startServer();
  const initRes = await init();
  const caps = initRes.result?.capabilities ?? {};
  caps.tools     ? ok('tools capability advertised')     : fail('tools capability missing');
  caps.resources ? ok('resources capability advertised') : fail('resources capability missing');
  caps.prompts   ? ok('prompts capability advertised')   : fail('prompts capability missing');
  initRes.result?.serverInfo?.name === 'vinance-recipes' ? ok('serverInfo.name = vinance-recipes') : fail('wrong serverInfo.name');

  const tools = (await send('tools/list')).result?.tools ?? [];
  tools.length === 3 ? ok(`3 tools registered`) : fail(`expected 3 tools, got ${tools.length}`);

  const resources = (await send('resources/list')).result?.resources ?? [];
  resources.length >= 42 ? ok(`${resources.length} resources registered (??2)`) : fail(`only ${resources.length} resources`);

  const prompts = (await send('prompts/list')).result?.prompts ?? [];
  prompts.length === 2 ? ok('2 prompts registered') : fail(`expected 2 prompts, got ${prompts.length}`);
  proc.kill();
}

// ????????????????????????????????????????????????????????
hdr(2, 'listRecipes ??all categories');
// ????????????????????????????????????????????????????????
{
  const { proc, send, init } = startServer();
  await init();

  for (const cat of ['all', 'animation', 'chart', 'component', 'module']) {
    const r = await send('tools/call', { name: 'listRecipes', arguments: { category: cat } });
    const t = r.result?.content?.[0]?.text ?? '';
    t.length > 20 ? ok(`listRecipes(${cat}) returns content`) : fail(`listRecipes(${cat}) empty`);
  }

  // Verify counts
  const all = (await send('tools/call', { name: 'listRecipes', arguments: { category: 'all' } })).result?.content?.[0]?.text ?? '';
  const m = all.match(/(\d+) free.*?(\d+) pro/) || all.match(/\((\d+) free [?\s?]* (\d+) pro\)/u) || all.match(/(\d+) free/)?.concat?.(all.match(/(\d+) pro/))?.filter(Boolean) || all.match(/(\d+) free.*?(\d+) pro/);
  m && +m[1] === 35 && +m[2] === 6 ? ok('counts: 35 free + 6 pro = 41') : fail(`wrong counts: ${all.slice(0,100)}`);
  proc.kill();
}

// ????????????????????????????????????????????????????????
hdr(3, 'searchRecipes ??keyword + full-text');
// ????????????????????????????????????????????????????????
{
  const { proc, send, init } = startServer();
  await init();

  const cases = [
    { q: 'button',          must: 'component-enhanced-button' },
    { q: 'toast',           must: 'component-toast' },
    { q: 'drawer',          must: 'component-drawer' },
    { q: 'accordion',       must: 'component-faq-accordion' },
    { q: 'table',           must: 'component-data-table' },
    { q: 'auth',            must: 'module-auth-provider' },
    { q: 'typewriter',      must: 'animation-typewriter' },
    { q: 'ResponsiveContainer', must: 'chart-recharts' }, // full-text in source code
    { q: 'IntersectionObserver', must: 'animation-scroll-reveal' }, // full-text
  ];

  for (const { q, must } of cases) {
    const t = (await send('tools/call', { name: 'searchRecipes', arguments: { query: q } })).result?.content?.[0]?.text ?? '';
    t.includes(must) ? ok(`search("${q}") ??${must}`) : fail(`search("${q}") missed ${must}`);
  }

  // No results case
  const empty = (await send('tools/call', { name: 'searchRecipes', arguments: { query: 'xyznonexistent999' } })).result?.content?.[0]?.text ?? '';
  empty.includes('No recipes found') ? ok('empty search returns helpful message') : fail('empty search silent');
  proc.kill();
}

// ????????????????????????????????????????????????????????
hdr(4, 'getRecipe ??free, pro gating, error');
// ????????????????????????????????????????????????????????
{
  sub('4a ??no API key (open access)');
  const { proc: p1, send: s1, init: i1 } = startServer();
  await i1();

  const free = (await s1('tools/call', { name: 'getRecipe', arguments: { id: 'animation-shimmer' } })).result?.content?.[0]?.text ?? '';
  free.includes('ShimmerWrapper') ? ok('free recipe: full source code returned') : fail('free recipe: missing source');

  const pro = (await s1('tools/call', { name: 'getRecipe', arguments: { id: 'chart-recharts' } })).result?.content?.[0]?.text ?? '';
  pro.length > 200 ? ok('pro recipe: open access when no key set') : fail('pro recipe: unexpectedly blocked');

  const nf = (await s1('tools/call', { name: 'getRecipe', arguments: { id: 'nonexistent-xyz' } })).result?.content?.[0]?.text ?? '';
  nf.includes('Not Found') || nf.includes('Available') ? ok('unknown id: helpful error returned') : fail('unknown id: bad error');
  p1.kill();

  sub('4b ??with VINANCE_API_KEY set');
  const { proc: p2, send: s2, init: i2 } = startServer({ VINANCE_API_KEY: 'test-secret-key' });
  await i2();

  const proGated = (await s2('tools/call', { name: 'getRecipe', arguments: { id: 'chart-recharts' } })).result?.content?.[0]?.text ?? '';
  proGated.includes('Pro Recipe') && proGated.includes('VINANCE_API_KEY') ? ok('pro recipe: gated when wrong/no apiKey') : fail('pro gating not working: ' + proGated.slice(0,80));

  const proUnlocked = (await s2('tools/call', { name: 'getRecipe', arguments: { id: 'chart-recharts', apiKey: 'test-secret-key' } })).result?.content?.[0]?.text ?? '';
  proUnlocked.length > 200 && !proUnlocked.includes('Pro Recipe ??') ? ok('pro recipe: unlocked with correct apiKey') : fail('pro unlock failed: ' + proUnlocked.slice(0,80));
  p2.kill();
}

// ????????????????????????????????????????????????????????
hdr(5, 'Resources ??read individual + catalog');
// ????????????????????????????????????????????????????????
{
  const { proc, send, init } = startServer();
  await init();

  const shimmer = (await send('resources/read', { uri: 'vinance-recipes://recipes/animation-shimmer' })).result?.contents?.[0] ?? {};
  shimmer.mimeType === 'text/markdown' ? ok('resource mimeType = text/markdown') : fail('wrong mimeType');
  (shimmer.text?.length ?? 0) > 500 ? ok(`shimmer resource: ${shimmer.text.length} chars`) : fail('shimmer resource too short');

  const catalog = (await send('resources/read', { uri: 'vinance-recipes://recipes/catalog' })).result?.contents?.[0] ?? {};
  catalog.mimeType === 'application/json' ? ok('catalog mimeType = application/json') : fail('catalog wrong mimeType');
  try {
    const arr = JSON.parse(catalog.text);
    arr.length === 41 ? ok(`catalog: ${arr.length} entries`) : fail(`catalog: expected 41, got ${arr.length}`);
    const hasAllFields = arr.every(r => r.id && r.name && r.category && r.tier && r.tags);
    hasAllFields ? ok('catalog: all entries have id/name/category/tier/tags') : fail('catalog: some entries missing fields');
    const freeCount = arr.filter(r => r.tier === 'free').length;
    const proCount  = arr.filter(r => r.tier === 'pro').length;
    freeCount === 35 && proCount === 6 ? ok(`catalog tiers: ${freeCount} free, ${proCount} pro`) : fail(`catalog tier counts: ${freeCount}F ${proCount}P`);
  } catch(e) { fail('catalog not valid JSON: ' + e.message); }

  // spot-check a pro resource gating
  proc.kill();
}

// ????????????????????????????????????????????????????????
hdr(6, 'Prompts ??structure + content');
// ????????????????????????????????????????????????????????
{
  const { proc, send, init } = startServer();
  await init();

  const explore = (await send('prompts/get', { name: 'explore-recipes', arguments: { projectType: 'saas dashboard' } })).result ?? {};
  explore.messages?.length > 0              ? ok('explore-recipes: has messages')               : fail('explore-recipes: no messages');
  explore.messages?.[0]?.role === 'user'    ? ok('explore-recipes: role=user')                  : fail('explore-recipes: wrong role');
  const et = explore.messages?.[0]?.content?.text ?? '';
  et.includes('listRecipes')                ? ok('explore-recipes: step 1 calls listRecipes')   : fail('explore-recipes: missing listRecipes');
  et.includes('searchRecipes')              ? ok('explore-recipes: step 2 calls searchRecipes') : fail('explore-recipes: missing searchRecipes');
  et.includes('getRecipe')                  ? ok('explore-recipes: step 3 calls getRecipe')     : fail('explore-recipes: missing getRecipe');
  et.includes('saas dashboard')             ? ok('explore-recipes: injects projectType arg')    : fail('explore-recipes: projectType not injected');

  const build = (await send('prompts/get', { name: 'build-feature', arguments: { feature: 'auth flow', framework: 'Next.js' } })).result ?? {};
  const bt = build.messages?.[0]?.content?.text ?? '';
  bt.includes('auth flow')                  ? ok('build-feature: injects feature arg')          : fail('build-feature: feature not injected');
  bt.includes('Next.js')                    ? ok('build-feature: injects framework arg')        : fail('build-feature: framework not injected');
  bt.includes('searchRecipes')              ? ok('build-feature: calls searchRecipes')          : fail('build-feature: missing searchRecipes');
  bt.includes('frontend/components/')       ? ok('build-feature: specifies component path')     : fail('build-feature: missing component path');
  proc.kill();
}

// ????????????????????????????????????????????????????????
hdr(7, 'HTTP mode');
// ????????????????????????????????????????????????????????
{
  const httpProc = spawn('node', [join(ROOT, 'index.js')], {
    stdio: ['pipe', 'pipe', 'pipe'],
    env: { ...process.env, PORT: '3199' },
  });

  let ready = false;
  httpProc.stderr.on('data', (d) => {
    if (d.toString().includes('3199')) ready = true;
  });

  await new Promise(r => setTimeout(r, 1500));

  try {
    // Health check
    const healthRes = await fetch('http://localhost:3199/health');
    const health = await healthRes.json();
    health.status === 'ok'     ? ok('GET /health ??{status:"ok"}')     : fail('health check failed: ' + JSON.stringify(health));
    health.mode === 'http'     ? ok('mode = http')                      : fail('wrong mode: ' + health.mode);
    health.recipes >= 41       ? ok(`health.recipes = ${health.recipes}`) : fail(`health.recipes = ${health.recipes}`);

    // MCP call over HTTP ??SDK requires Accept: application/json, text/event-stream
    const mcpRes = await fetch('http://localhost:3199/mcp', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json, text/event-stream',
      },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {
        protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'http-test', version: '1' }
      }}),
    });
    if (mcpRes.ok) {
      const text = await mcpRes.text();
      // StreamableHTTP responds with SSE: "event: message\ndata: {...}\n\n"
      const dataLine = text.split('\n').find(l => l.startsWith('data:'));
      if (dataLine) {
        const mcp = JSON.parse(dataLine.replace(/^data:\s*/, ''));
        mcp.result?.serverInfo?.name === 'vinance-recipes' ? ok('POST /mcp ??MCP handshake OK (SSE)') : fail('HTTP MCP handshake bad serverInfo: ' + dataLine.slice(0,100));
      } else {
        // Maybe plain JSON response
        try {
          const mcp = JSON.parse(text);
          mcp.result?.serverInfo?.name === 'vinance-recipes' ? ok('POST /mcp ??MCP handshake OK (JSON)') : fail('HTTP MCP handshake failed: ' + text.slice(0,100));
        } catch { fail('HTTP MCP: unparseable response: ' + text.slice(0,100)); }
      }
    } else {
      fail(`HTTP MCP handshake: status ${mcpRes.status}`);
    }

  } catch (e) {
    fail('HTTP mode error: ' + e.message);
  }

  // Auth test
  const httpAuthProc = spawn('node', [join(ROOT, 'index.js')], {
    stdio: ['pipe', 'pipe', 'pipe'],
    env: { ...process.env, PORT: '3198', VINANCE_API_KEY: 'secret123' },
  });
  await new Promise(r => setTimeout(r, 1500));

  try {
    // No auth ??401
    const noAuth = await fetch('http://localhost:3198/mcp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {} }),
    });
    noAuth.status === 401 ? ok('HTTP auth: no token ??401') : fail(`HTTP auth: expected 401, got ${noAuth.status}`);

    // Wrong token ??401
    const wrongAuth = await fetch('http://localhost:3198/mcp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer wrongtoken' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {} }),
    });
    wrongAuth.status === 401 ? ok('HTTP auth: wrong token ??401') : fail(`HTTP auth: expected 401, got ${wrongAuth.status}`);

    // Correct token ??200
    const goodAuth = await fetch('http://localhost:3198/mcp', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json, text/event-stream',
        Authorization: 'Bearer secret123',
      },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: {
        protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 't', version: '1' }
      }}),
    });
    goodAuth.status === 200 ? ok('HTTP auth: correct token ??200') : fail(`HTTP auth: expected 200, got ${goodAuth.status}`);
  } catch (e) {
    fail('HTTP auth test error: ' + e.message);
  }

  httpProc.kill();
  httpAuthProc.kill();
}

// ????????????????????????????????????????????????????????
hdr(8, 'Cursor MCP registration');
// ????????????????????????????????????????????????????????
{
  // Check project-level mcp.json
  const projMcp = join(ROOT, '..', '.cursor', 'mcp.json');
  if (existsSync(projMcp)) {
    try {
      const cfg = JSON.parse(readFileSync(projMcp, 'utf8'));
      cfg.mcpServers?.['vinance-recipes'] ? ok('.cursor/mcp.json: vinance-recipes registered') : fail('.cursor/mcp.json: vinance-recipes NOT registered');
      const args = cfg.mcpServers?.['vinance-recipes']?.args?.[0] ?? '';
      existsSync(args) ? ok(`.cursor/mcp.json: index.js path exists on disk`) : fail(`.cursor/mcp.json: index.js path invalid: ${args}`);
    } catch { fail('.cursor/mcp.json: invalid JSON'); }
  } else { fail('.cursor/mcp.json: file not found'); }

  // Check Cursor project cache ??note: path uses Windows-style backslashes
  const cursorCache = 'C:/Users/lenovo/.cursor/projects/c-Users-lenovo-vinance-platform/mcps/user-vinance-recipes';
  existsSync(cursorCache) ? ok('Cursor MCP cache directory exists') : fail('Cursor MCP cache directory missing');
  ['SERVER_METADATA.json', 'tools/listRecipes.json', 'tools/searchRecipes.json', 'tools/getRecipe.json',
   'prompts/explore-recipes.json', 'prompts/build-feature.json'].forEach(f => {
    const p = join(cursorCache, f);
    existsSync(p) ? ok(`cache: ${f}`) : fail(`cache: ${f} missing`);
  });

  // Count resource descriptors
  const resDir = join(cursorCache, 'resources');
  if (existsSync(resDir)) {
    const { readdirSync } = await import('node:fs');
    const files = readdirSync(resDir).filter(f => f.endsWith('.json'));
    files.length >= 42 ? ok(`cache: ${files.length} resource descriptors`) : fail(`cache: only ${files.length} resource descriptors`);
  } else { fail('cache: resources/ directory missing'); }
}

// ????????????????????????????????????????????????????????
hdr(9, 'Skills installation');
// ????????????????????????????????????????????????????????
{
  const globalSkills = join(homedir(), '.agents', 'skills');
  const lockFile = join(homedir(), '.agents', '.skill-lock.json');

  for (const skill of ['add-component', 'build-feature', 'explore-recipes']) {
    const skillPath = join(globalSkills, skill, 'SKILL.md');
    if (existsSync(skillPath)) {
      const content = readFileSync(skillPath, 'utf8');
      content.includes('vinance') || content.includes('Vinance')
        ? ok(`~/.agents/skills/${skill}/SKILL.md installed`)
        : fail(`~/.agents/skills/${skill}/SKILL.md content wrong`);
    } else {
      fail(`~/.agents/skills/${skill}/SKILL.md missing`);
    }
  }

  if (existsSync(lockFile)) {
    try {
      const lock = JSON.parse(readFileSync(lockFile, 'utf8'));
      ['add-component','build-feature','explore-recipes'].forEach(s => {
        lock.skills?.[s]?.source === 'Austinnui/vinance-recipes-skills'
          ? ok(`skill-lock: ${s} ??Austinnui/vinance-recipes-skills`)
          : fail(`skill-lock: ${s} source wrong: ${lock.skills?.[s]?.source}`);
      });
    } catch { fail('skill-lock.json: invalid JSON'); }
  } else { fail('~/.agents/.skill-lock.json missing'); }
}

// ????????????????????????????????????????????????????????
hdr(10, 'Recipe content quality spot-check');
// ????????????????????????????????????????????????????????
{
  const { proc, send, init } = startServer();
  await init();

  const checks = [
    { id: 'component-enhanced-button', must: ['export', 'Button', 'className'], label: 'EnhancedButton has exports' },
    { id: 'component-toast',           must: ['ToastProvider', 'useToast', 'context'], label: 'Toast has Provider + hook' },
    { id: 'animation-scroll-reveal',   must: ['IntersectionObserver', 'useEffect'], label: 'ScrollReveal uses IntersectionObserver' },
    { id: 'module-dashboard-layout',   must: ['sidebar', 'nav', 'layout'], label: 'DashboardLayout has sidebar/nav' },
    { id: 'component-data-table',      must: ['sort', 'pagination', 'column'], label: 'DataTable has sort + pagination' },
  ];

  for (const { id, must, label } of checks) {
    const t = (await send('tools/call', { name: 'getRecipe', arguments: { id } })).result?.content?.[0]?.text?.toLowerCase() ?? '';
    const allPresent = must.every(kw => t.includes(kw.toLowerCase()));
    allPresent ? ok(label) : fail(`${label} ??missing: ${must.filter(k => !t.includes(k.toLowerCase())).join(', ')}`);
  }

  proc.kill();
}

// ?????????????????????????????????????????????????????
console.log('\n' + '?'.repeat(55));
console.log(`  RESULT: ${passed} passed  /  ${failed} failed  /  ${passed+failed} total`);
console.log('?'.repeat(55));
if (failed > 0) {
  console.log('\n  Some tests failed ? see above for details.\n');
  process.exit(1);
} else {
  console.log('\n  All tests passed! MCP server ready for production.\n');
}
