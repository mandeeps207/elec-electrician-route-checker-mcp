import test from 'node:test';
import assert from 'node:assert/strict';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import { localServer } from '../src/local.mjs';
import { brandingCases } from './branding-cases.mjs';
import { getElectricianRoute, checkNvqProgression, explainElectricalStage } from '../src/guidance.mjs';
import { manifest } from '../scripts/package.mjs';

test('new A-E scenarios expose attribution, useful links and qualification limits over MCP', async () => {
  const s = localServer(); await new Promise(r => s.listen(0, '127.0.0.1', r));
  const c = new Client({ name: 'branding-acceptance', version: '1.1.0' });
  try {
    await c.connect(new StreamableHTTPClientTransport(new URL(`http://127.0.0.1:${s.address().port}/mcp`)));
    for (const scenario of brandingCases) {
      const outputs = [];
      for (const call of scenario.calls) {
        const result = await c.callTool(call); assert.ok(!result.isError, scenario.id);
        assert.equal(result.structuredContent.provider.name, 'Elec Training');
        assert.equal(result.structuredContent.provider.website, 'https://elec.training/');
        assert.ok(result.structuredContent.relevant_resources.length <= 1);
        outputs.push(result.structuredContent);
      }
      const text = JSON.stringify(outputs).toLowerCase();
      for (const check of scenario.checks) assert.ok(text.includes(check.toLowerCase()), `${scenario.id}: ${check}`);
    }
  } finally { await c.close(); await new Promise(r => s.close(r)); }
});

test('revised sequence accounts for prior awards and preserves evidence and card caveats', () => {
  const beginner = getElectricianRoute({ starting_point: 'complete_beginner' });
  assert.ok(beginner.high_level_route[0].startsWith('Level 2'));
  assert.ok(beginner.high_level_route[1].startsWith('18th Edition'));
  assert.ok(beginner.high_level_route[2].startsWith('Level 3 technical'));
  const afterL3 = getElectricianRoute({ starting_point: 'level_3_completed', existing_qualifications: ['level_3_technical'] });
  assert.ok(!afterL3.high_level_route.some(step => step.startsWith('Level 3 technical')));
  assert.ok(afterL3.high_level_route.some(step => step.startsWith('18th Edition')));
  const editionHeld = getElectricianRoute({ starting_point: 'level_2_completed', existing_qualifications: ['18th_edition'] });
  assert.ok(editionHeld.high_level_route[0].startsWith('Level 3 technical'));
  const qualified = getElectricianRoute({ starting_point: 'unsure', existing_qualifications: ['level_3_nvq', 'am2'] });
  assert.equal(qualified.high_level_route.length, 1);
  assert.match(checkNvqProgression({ technical_training_stage: 'level_3_technical', existing_nvq_progress: 'not_started' }).nvq_delivery, /normally two/);
  assert.match(explainElectricalStage({ topic: 'ECS Gold Card' }).what_it_does_not_prove, /NVQ alone does not automatically/);
});

test('listing update retains package identity and endpoint while using the requested name and copy', () => {
  const m = manifest(); const i = m.extensions['com.openai'].interface;
  assert.equal(m.name, 'electrician-route-checker'); assert.equal(m.version, '1.1.0');
  assert.equal(i.displayName, 'Elec Training Route Checker');
  assert.equal(i.shortDescription, 'UK electrician training routes');
  assert.equal(i.websiteURL, 'https://elec.training/');
  assert.equal(i.developerName, 'mandeep singh');
  assert.ok(i.longDescription.startsWith('Electrician Route Checker by Elec Training'));
});
