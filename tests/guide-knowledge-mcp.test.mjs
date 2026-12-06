import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import ts from 'typescript';

const source = fs.readFileSync('base44/functions/guideKnowledgeMcp/entry.ts', 'utf8');
function server(fetchImpl = () => { throw new Error('Unexpected network access'); }) {
  const exports = {};
  vm.runInNewContext(ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS } }).outputText,
    { exports, Request, Response, Headers, URL, AbortSignal, TextDecoder, Uint8Array, fetch: fetchImpl });
  return exports;
}
const lesson = (id, title, text) => ({ id, title, collection: 'Business foundations', summary: title, takeaway: 'Understand the work first.', contentMarkdown: text, canonicalUrl: 'https://newtechadvertising.com/knowledge/' + id, relatedResources: [] });
const raw = { schemaVersion: 1, revision: 'a'.repeat(64), lessons: [
  lesson('ai-foundations/start-with-the-work-not-the-tool', 'Start With the Work, Not the Tool', 'Begin with the workflow before choosing artificial intelligence. '.repeat(90)),
  lesson('business-foundations/why-trust-comes-before-marketing', 'Why Trust Comes Before Marketing', 'Trust grows through evidence, consistency and relationships.'),
] };
const api = server();
const catalog = api.validateCatalog(raw);
const request = (message, headers = {}) => new Request('https://newtechadvertising.com/api/functions/guideKnowledgeMcp', { method: 'POST', headers: { 'content-type': 'application/json', Accept: 'application/json, text/event-stream', ...headers }, body: JSON.stringify(message) });
const rpc = (method, params = {}, id = 1) => ({ jsonrpc: '2.0', id, method, params });
async function call(name, args, target = api, deps = { loadCatalog: async () => catalog }) {
  const response = await target.handleMcpRequest(request(rpc('tools/call', { name, arguments: args })), deps);
  return (await response.json()).result;
}

test('initialization and discovery work without accessing website or private data', async () => {
  const initialized = await (await api.handleMcpRequest(request(rpc('initialize', { protocolVersion: '2025-11-25' })))).json();
  assert.equal(initialized.result.protocolVersion, '2025-11-25');
  const listed = await (await api.handleMcpRequest(request(rpc('tools/list')))).json();
  assert.deepEqual(listed.result.tools.map(tool => tool.name), ['search_nta_lessons', 'get_nta_lesson']);
  for (const tool of listed.result.tools) {
    assert.equal(tool.annotations.readOnlyHint, true);
    assert.equal(tool.annotations.destructiveHint, false);
    assert.equal(tool.annotations.openWorldHint, true);
    assert.equal(tool.inputSchema.additionalProperties, false);
  }
});
test('search ranks the matching lesson and returns canonical sources', async () => {
  const result = await call('search_nta_lessons', { query: 'trust before marketing', limit: 1 });
  assert.equal(result.structuredContent.result_count, 1);
  assert.equal(result.structuredContent.lessons[0].lesson_id, raw.lessons[1].id);
  assert.match(result.structuredContent.lessons[0].canonical_url, /^https:\/\/newtechadvertising.com\/knowledge\//);
});
test('a topic with no matches returns an empty list', async () => {
  const result = await call('search_nta_lessons', { query: 'zygomatic astrophysics' });
  assert.equal(result.structuredContent.result_count, 0);
});
test('lesson pagination reconstructs the exact published text', async () => {
  let text = '', offset = 0;
  for (;;) {
    const result = await call('get_nta_lesson', { lesson_id: raw.lessons[0].id, offset, max_chars: 1000 });
    const page = result.structuredContent;
    assert.equal(page.offset, offset); text += page.content_markdown;
    if (!page.has_more) { assert.equal(page.next_offset, null); break; }
    assert.ok(page.next_offset > offset); offset = page.next_offset;
  }
  assert.equal(text, raw.lessons[0].contentMarkdown);
});
test('unknown lesson identifiers return a useful error', async () => {
  const result = await call('get_nta_lesson', { lesson_id: 'private/customer-records' });
  assert.equal(result.isError, true);
  assert.match(result.content[0].text, /No published NTA lesson/);
});
test('bad arguments cannot reach the public content loader', async () => {
  let loads = 0;
  const deps = { loadCatalog: async () => { loads++; return catalog; } };
  for (const [name, args] of [
    ['get_nta_lesson', { lesson_id: 'https://localhost/secrets' }],
    ['get_nta_lesson', { lesson_id: '../client-records' }],
    ['get_nta_lesson', { lesson_id: raw.lessons[0].id, max_chars: 1000000 }],
    ['search_nta_lessons', { query: 'trust', limit: 0 }],
    ['search_nta_lessons', { query: 'trust', url: 'https://localhost' }],
    ['search_nta_lessons', { query: 'x'.repeat(401) }],
  ]) assert.equal((await call(name, args, api, deps)).isError, true);
  assert.equal(loads, 0);
});
test('only the fixed published catalog is fetched; no customer-selected URLs', async () => {
  const urls = [];
  const target = server(async (url, options) => { urls.push(url); assert.equal(options.redirect, 'error'); return Response.json(raw); });
  await call('get_nta_lesson', { lesson_id: raw.lessons[0].id }, target, {});
  await call('search_nta_lessons', { query: 'trust' }, target, {});
  assert.deepEqual(urls, ['https://newtechadvertising.com/guide-knowledge.json']);
});
test('catalog projection excludes unexpected fields and private resource links', () => {
  const value = structuredClone(raw);
  value.lessons[0].customer_email = 'private@example.invalid';
  value.lessons[0].relatedResources = [{ title: 'Private area', url: 'https://newtechadvertising.com/admin' }, { title: 'External', url: 'https://attacker.invalid' }, { title: 'Lesson', url: raw.lessons[1].canonicalUrl }];
  const safe = api.validateCatalog(value);
  assert.equal(safe.lessons[0].customer_email, undefined);
  assert.equal(safe.lessons[0].relatedResources.length, 1);
});
test('catalog validation rejects foreign canonical URLs and duplicate IDs', () => {
  const foreign = structuredClone(raw); foreign.lessons[0].canonicalUrl = 'https://attacker.invalid';
  assert.throws(() => api.validateCatalog(foreign));
  assert.throws(() => api.validateCatalog({ ...raw, lessons: [raw.lessons[0], raw.lessons[0]] }));
});
test('upstream outage does not fabricate a lesson or leak internal errors', async () => {
  const result = await call('get_nta_lesson', { lesson_id: raw.lessons[0].id }, api, { loadCatalog: async () => { throw new Error('internal-token-that-must-stay-private'); } });
  assert.equal(result.isError, true);
  assert.match(result.content[0].text, /temporarily unavailable/);
  assert.doesNotMatch(JSON.stringify(result), /internal-token/);
});
test('untrusted browser origins are rejected before content access', async () => {
  const response = await api.handleMcpRequest(request(rpc('tools/list'), { Origin: 'https://attacker.invalid' }));
  assert.equal(response.status, 403);
});
test('public ChatGPT origin receives its own allowed CORS origin', async () => {
  const response = await api.handleMcpRequest(request(rpc('tools/list'), { Origin: 'https://chatgpt.com' }));
  assert.equal(response.headers.get('access-control-allow-origin'), 'https://chatgpt.com');
});
test('notifications use 202 with no response body', async () => {
  const response = await api.handleMcpRequest(request({ jsonrpc: '2.0', method: 'notifications/initialized' }));
  assert.equal(response.status, 202); assert.equal(await response.text(), '');
});
test('stateless transport returns 405 to SSE GET and DELETE', async () => {
  for (const method of ['GET', 'DELETE']) assert.equal((await api.handleMcpRequest(new Request('https://newtechadvertising.com/api/functions/guideKnowledgeMcp', { method }))).status, 405);
});
test('malformed, batched and oversized requests fail without network calls', async () => {
  for (const [body, expected] of [['{', 400], ['[]', 400], ['x'.repeat(17000), 413]]) {
    const response = await api.handleMcpRequest(new Request('https://newtechadvertising.com/api/functions/guideKnowledgeMcp', { method: 'POST', headers: { 'content-type': 'application/json' }, body }));
    assert.equal(response.status, expected);
  }
});
test('unsupported protocol and content types are rejected', async () => {
  assert.equal((await api.handleMcpRequest(request(rpc('ping'), { 'mcp-protocol-version': 'invalid' }))).status, 400);
  assert.equal((await api.handleMcpRequest(request(rpc('ping'), { 'content-type': 'text/plain' }))).status, 415);
});
test('unknown methods and tool names are protocol errors', async () => {
  const method = await (await api.handleMcpRequest(request(rpc('customers/delete')))).json();
  assert.equal(method.error.code, -32601);
  const tool = await (await api.handleMcpRequest(request(rpc('tools/call', { name: 'send_message', arguments: {} })))).json();
  assert.equal(tool.error.code, -32602);
});
test('request ID zero is preserved', async () => {
  const response = await (await api.handleMcpRequest(request(rpc('ping', {}, 0)))).json();
  assert.equal(response.id, 0);
});
