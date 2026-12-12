// Unit tests for the risk scoring in src/index.js.
// These run WITHOUT Forge / Jira / Confluence: scoreEvidence is pure logic
// over an issue object shaped like the Jira REST response.
// Run: npm test   (in this directory, after npm install)
import test from 'node:test';
import assert from 'node:assert/strict';

// @forge/api cannot run outside Forge, so stub it before importing index.js.
// Node's module mocking via --test + import maps is overkill here: instead we
// import the file text, strip the Forge import line, and evaluate the pure
// functions. This keeps the test honest about the shipped scoring rules
// (it reads them from the real file) without needing a Forge runtime.
// NOTE: values come back from a vm realm, so array assertions use join(',')
// instead of deepStrictEqual (cross-realm prototypes fail strict checks).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';

const srcPath = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'index.js');
let src = readFileSync(srcPath, 'utf8');
// Remove the Forge import and the api-using functions' bodies are kept but
// never called; only scoreEvidence + EVIDENCE_RULES are exercised.
src = src.replace(/^import api.*$/m, 'const api = null;');
src = src.replace(/^export /gm, '');
const context = vm.createContext({ console });
vm.runInContext(src + '\nthis.__test = { scoreEvidence, EVIDENCE_RULES };', context);
const { scoreEvidence } = context.__test;

function issue({ attachments = [], status = 'In Progress', assignee = 'Ada', labels = [] } = {}) {
  return {
    key: 'AUDIT-DEMO-9',
    fields: {
      summary: 'Test issue',
      status: { name: status, statusCategory: { key: status === 'Done' ? 'done' : status === 'To Do' ? 'new' : 'indeterminate' } },
      assignee: assignee ? { displayName: assignee } : null,
      labels,
      attachment: attachments.map((filename) => ({ filename, created: '2026-12-01', author: { displayName: 'Ada' } })),
    },
  };
}

test('all three evidences present, Done -> Low 0', () => {
  const r = scoreEvidence(issue({ status: 'Done', attachments: ['invoice-a.pdf', 'contract-a.pdf', 'approval-a.pdf'] }));
  assert.equal(r.riskScore, 0);
  assert.equal(r.riskLevel, 'Low');
  assert.equal(r.missing.join(','), '');
});

test('only contract, Done -> High 90 (demo DEMO-2)', () => {
  const r = scoreEvidence(issue({ status: 'Done', attachments: ['contract-beta.pdf'] }));
  assert.equal(r.riskScore, 90);
  assert.equal(r.riskLevel, 'High');
  assert.equal(r.missing.join(','), 'invoice,approval');
});

test('no attachments, no assignee, Done -> capped at 100 (demo DEMO-4)', () => {
  const r = scoreEvidence(issue({ status: 'Done', assignee: null, attachments: [] }));
  assert.equal(r.riskScore, 100);
  assert.equal(r.riskLevel, 'High');
});

test('invoice only, In Progress -> Medium 60 (demo DEMO-3)', () => {
  const r = scoreEvidence(issue({ attachments: ['invoice-gamma.pdf'] }));
  assert.equal(r.riskScore, 60);
  assert.equal(r.riskLevel, 'Medium');
});

test('receipt counts as invoice, approval present, Done -> Medium 50 (demo DEMO-5)', () => {
  const r = scoreEvidence(issue({ status: 'Done', attachments: ['receipt-offsite.pdf', 'approval-manager.pdf'] }));
  assert.equal(r.riskScore, 50);
  assert.equal(r.riskLevel, 'Medium');
});

test('approval only, In Progress -> High 70 boundary (demo DEMO-8)', () => {
  const r = scoreEvidence(issue({ attachments: ['approval-cmo.pdf'] }));
  assert.equal(r.riskScore, 70);
  assert.equal(r.riskLevel, 'High');
});

test('label has-invoice counts as evidence', () => {
  const r = scoreEvidence(issue({ labels: ['has-invoice', 'has-contract', 'has-approval'] }));
  assert.equal(r.riskScore, 0);
  assert.equal(r.missing.join(','), '');
});
