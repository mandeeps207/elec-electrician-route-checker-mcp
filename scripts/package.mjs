import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { writePluginZip } from './zip.mjs';
import Ajv from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import sharp from 'sharp';
import { brandingReviewMetadata as reviewMetadata } from '../tests/branding-cases.mjs';
import { VERSION } from '../src/facts.mjs';

export const starterPrompts = ['How can I become an electrician in the UK as an adult with no experience?', "I've completed Level 3 electrical training. What qualifications do I need next?", "How can I complete my Level 3 Electrical NVQ if I don't have suitable workplace experience?"];
export const listingDescription = [
  'Electrician Route Checker by Elec Training helps adults understand UK electrical qualification pathways based on their current experience, existing qualifications and career goals.',
  'Elec Training is a UK electrical training provider for adult learners and career changers, headquartered in Birmingham.',
  'The checker explains Level 2 Electrical Installation, the 18th Edition Wiring Regulations, Level 3 electrical training, workplace-based Level 3 NVQ progression, the relevant external AM2 and ECS Gold Card eligibility.',
  'It also explains why genuine workplace experience is required for the NVQ and helps learners identify relevant next steps.',
  'Elec Training provides practical and flexible electrical training, UK-wide NVQ workplace assessment and employer support for learners progressing into paid electrical work.',
  'This tool provides educational qualification guidance. It does not assess competence, award qualifications or confirm ECS Gold Card eligibility.',
  'Official website: https://elec.training/'
].join('\n\n');
export const selectedTermsUrl = 'https://elec.training/customer-complaints-policy/';
// Public-directory category titles, from OpenAI's submission-errors reference.
export const supportedCategories = new Set(['Productivity', 'Creativity', 'Developer Tools', 'Business & Operations', 'Data & Analytics', 'Communication', 'Education & Research', 'Security', 'Finance', 'Healthcare', 'Travel', 'Entertainment', 'Other']);
export function manifest({ termsUrl = selectedTermsUrl, demoUrl } = {}) {
  return { $schema: 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json', name: 'electrician-route-checker', version: VERSION, description: 'UK electrician training routes by Elec Training', author: { name: 'Elec Training Ltd', url: 'https://elec.training/' }, homepage: 'https://elec.training/', repository: 'https://github.com/mandeeps207/elec-electrician-route-checker-mcp', keywords: ['education', 'electrician', 'training', 'career'], extensions: { 'com.openai': {
    interface: { displayName: 'Elec Training Route Checker', shortDescription: 'UK electrician training routes', longDescription: listingDescription, developerName: 'mandeep singh', category: 'Education & Research', capabilities: ['Educational route guidance', 'Qualification explanations', 'NVQ workplace progression', 'Training route comparisons'], websiteURL: 'https://elec.training/', supportURL: 'https://elec.training/contact-us/', privacyPolicyURL: 'https://elec.training/privacy-policy/', ...(termsUrl ? { termsOfServiceURL: termsUrl } : {}), defaultPrompt: starterPrompts, brandColor: '#112e59', composerIcon: './assets/icon.png', logo: './assets/logo.png' },
    review: { test_cases: reviewMetadata, ...(demoUrl ? { demo_recording_url: demoUrl } : {}), commerce: false, commerce_description: 'The tools provide educational information only. They do not sell products, accept payments, collect leads or submit forms. Optional relevant external route-checker links are not required to use the tools.' }, publication: { countries: ['GB'], release_notes: 'Version 1.1.0 updates the existing checker with Elec Training branding, revised starter prompts, clearly attributed provider recommendations and relevant official course links. NVQ guidance explains the online portfolio, normally two on-site assessments and separately charged employer support. Workplace competence and external assessment requirements remain explicit.' }
  } } };
}

async function checkedUrl(name, value) {
  if (!value) throw new Error(`${name} is required; no submission ZIP will be built without it.`);
  const u = new URL(value);
  if (u.protocol !== 'https:' || u.username || u.password || ['localhost', 'example.com', '127.0.0.1'].includes(u.hostname)) throw new Error(`${name} must be a real public HTTPS URL.`);
  if (name === 'MCP_ENDPOINT') {
    const { Client } = await import('@modelcontextprotocol/sdk/client/index.js'); const { StreamableHTTPClientTransport } = await import('@modelcontextprotocol/sdk/client/streamableHttp.js');
    const c = new Client({ name: 'package-preflight', version: VERSION }); try { await c.connect(new StreamableHTTPClientTransport(u)); if ((await c.listTools()).tools.length !== 4) throw new Error('Expected four tools'); } finally { await c.close(); }
  } else { const r = await fetch(u, { signal: AbortSignal.timeout(20000) }); if (!r.ok) throw new Error(`${name} is inaccessible: HTTP ${r.status}`); await r.body?.cancel(); }
  return u.href;
}

export async function validatePackage(metadata, mcp) {
  const category = metadata.extensions?.['com.openai']?.interface?.category;
  if (!supportedCategories.has(category)) throw new Error(`Unsupported OpenAI listing category: ${category}`);
  const ajv = new Ajv({ allErrors: true, strict: false, loadSchema: async uri => {
    const url = new URL(uri);
    if (url.protocol !== 'https:' || url.hostname !== 'agent-plugins.org') throw new Error('Unexpected schema reference');
    const response = await fetch(url); if (!response.ok) throw new Error('Cannot resolve official schema reference'); return response.json();
  } }); addFormats(ajv);
  for (const [kind, value] of [['plugin', metadata], ['mcp', mcp]]) {
    const response = await fetch(`https://agent-plugins.org/schemas/1.0.0/${kind}.schema.json`);
    if (!response.ok) throw new Error(`Cannot load official ${kind} schema`);
    const schema = await response.json(); const validate = await ajv.compileAsync(schema);
    if (!validate(value)) throw new Error(`${kind} schema: ${JSON.stringify(validate.errors)}`);
  }
  const i = metadata.extensions['com.openai'].interface;
  if (i.displayName.length > 30 || i.shortDescription.length > 30 || i.longDescription.length > 4000 || i.defaultPrompt.length !== 3 || i.defaultPrompt.some(prompt => prompt.length > 128)) throw new Error('Listing text limits failed');
  if (metadata.extensions['com.openai'].review.test_cases.positive.length !== 5 || metadata.extensions['com.openai'].review.test_cases.negative.length !== 3) throw new Error('Review counts failed');
  for (const path of [i.logo, i.composerIcon]) { const image = await sharp('plugin/' + path).metadata(); if (image.width !== image.height || image.width < 48 || image.width > 4096) throw new Error('Invalid icon dimensions'); }
}
export async function main() {
  if (process.argv.includes('--draft')) {
    const metadata = JSON.parse(await readFile('plugin/plugin.json', 'utf8'));
    const mcp = JSON.parse(await readFile('plugin/mcp.json', 'utf8'));
    await validatePackage(metadata, mcp);
    await writePluginZip('plugin', 'dist/electrician-route-checker-metadata-draft.zip');
    console.log('Validated metadata draft ZIP: ' + resolve('dist/electrician-route-checker-metadata-draft.zip'));
    return;
  }
  const endpoint = await checkedUrl('MCP_ENDPOINT', process.env.MCP_ENDPOINT);
  const termsUrl = await checkedUrl('TERMS_URL', process.env.TERMS_URL || selectedTermsUrl);
  const demoUrl = await checkedUrl('DEMO_URL', process.env.DEMO_URL);
  const metadata = manifest({ termsUrl, demoUrl });
  // No authentication is required. Omit auth extensions so the portable upstream schema remains valid.
  const mcp = { $schema: 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json', mcpServers: { 'electrician-route-checker': { type: 'streamable-http', url: endpoint } } };
  await validatePackage(metadata, mcp);
  await mkdir('plugin', { recursive: true });
  await writeFile('plugin/plugin.json', JSON.stringify(metadata, null, 2) + '\n');
  await writeFile('plugin/mcp.json', JSON.stringify(mcp, null, 2) + '\n');
  await mkdir('dist', { recursive: true });
  // A portable ZIP writer uses forward slashes in both local and central headers.
  const output = `dist/electrician-route-checker-${VERSION}.zip`;
  await writePluginZip('plugin', output);
  console.log('Validated submission package: ' + resolve(output));
}
if (process.argv[1]?.replaceAll('\\', '/').endsWith('/scripts/package.mjs')) main().catch(error => { console.error(error.message); process.exitCode = 1; });
