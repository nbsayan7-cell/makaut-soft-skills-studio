import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { UNITS } from '../src/data/units.js';
import { FULL_STUDY } from '../src/data/fullStudy.js';
import { DETAILED_ANSWERS } from '../src/data/detailedAnswers.js';
import { PYQ_BANK } from '../src/data/pyqBank.js';
import {
  COMMONS_WEB_VISUALS,
  COVERAGE_MANIFEST,
  FINAL_MEMORY_LIST,
  REVISION_PRIORITY_LIST,
  SOURCE_PDFS,
  SOURCE_WEB_REFERENCES,
  TWO_HOUR_REVISION_PLAN,
} from '../src/data/sourceManifest.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function assertAsset(relPath) {
  const clean = relPath.replace(/^\.\//, '');
  const full = path.join(ROOT, 'public', clean);
  assert.ok(fs.existsSync(full), `Missing asset: ${full}`);
  assert.ok(fs.statSync(full).size > 0, `Empty asset: ${full}`);
}

// 1. Units & Lesson completeness
assert.equal(UNITS.length, 12, 'Expected 12 units');
for (let id = 1; id <= 12; id++) {
  const unit = UNITS.find((u) => u.id === id);
  assert.ok(unit, `Missing unit ${id}`);
  assertAsset(unit.image);
  assert.ok(Array.isArray(FULL_STUDY[id]) && FULL_STUDY[id].length >= 2, `Expected >=2 Full Study sections for Unit ${id}`);
  assert.ok(Array.isArray(DETAILED_ANSWERS[id]) && DETAILED_ANSWERS[id].length >= 1, `Expected >=1 Detailed Q&A for Unit ${id}`);
}

// 2. Commons diagrams & references
for (const [uid, vis] of Object.entries(COMMONS_WEB_VISUALS)) {
  assertAsset(vis.localSrc);
  assert.ok(vis.license.includes('CC BY-SA') || vis.license === 'Public domain', `Invalid license for Unit ${uid}`);
  assert.ok(vis.commonsUrl.startsWith('https://commons.wikimedia.org/wiki/File:'), `Missing Commons URL for Unit ${uid}`);
}
assert.equal(SOURCE_WEB_REFERENCES.length, 7, 'Expected 7 outbound source reference URLs');
assert.equal(SOURCE_PDFS.length, 2, 'Expected 2 supplied source PDF metadata entries');

// 3. PYQ & Practice Bank exact counts
const pyq2025 = PYQ_BANK.filter((p) => p.paper === '2025 OE-EC506A');
const ga2025 = pyq2025.filter((p) => p.marks === 1);
const gb2025 = pyq2025.filter((p) => p.marks === 5);
const gc2025 = pyq2025.filter((p) => p.marks === 15);
const pyq2026 = PYQ_BANK.filter((p) => p.year === '2026');
const prac = PYQ_BANK.filter((p) => p.year === 'Practice');
const prac1 = prac.filter((p) => p.marks === 1);
const prac5 = prac.filter((p) => p.marks === 5);
const prac15 = prac.filter((p) => p.marks === 15);

assert.equal(ga2025.length, 12, 'Expected 12 Group A (2025) questions');
assert.equal(gb2025.length, 5, 'Expected 5 Group B (2025) questions');
assert.equal(gc2025.length, 5, 'Expected 5 Group C (2025) questions');
assert.equal(pyq2026.length, 3, 'Expected 3 overlapping 2026 HM-HU501 questions');
assert.equal(prac1.length, 10, 'Expected 10 extra 1M practice questions');
assert.equal(prac5.length, 9, 'Expected 9 extra 5M practice questions');
assert.equal(prac15.length, 6, 'Expected 6 extra 15M practice questions');
assert.equal(PYQ_BANK.length, 50, 'Expected 50 total PYQ + Practice entries');

// 4. Revision assets
assert.equal(TWO_HOUR_REVISION_PLAN.length, 8, 'Expected 8 intervals in 2-hour revision plan');
assert.equal(REVISION_PRIORITY_LIST.length, 13, 'Expected 13 priority topics');
assert.equal(FINAL_MEMORY_LIST.length, 7, 'Expected 7 final memory frameworks');

// 5. Coverage Manifest token audit against all rendered data modules
const corpus = [
  JSON.stringify(UNITS),
  JSON.stringify(FULL_STUDY),
  JSON.stringify(DETAILED_ANSWERS),
  JSON.stringify(PYQ_BANK),
  JSON.stringify(SOURCE_WEB_REFERENCES),
  JSON.stringify(TWO_HOUR_REVISION_PLAN),
  JSON.stringify(REVISION_PRIORITY_LIST),
  JSON.stringify(FINAL_MEMORY_LIST),
].join('\n');

const lowerCorpus = corpus
  .replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&')
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>')
  .toLowerCase();
for (const span of COVERAGE_MANIFEST) {
  for (const tok of span.requiredTokens) {
    assert.ok(
      lowerCorpus.includes(tok.toLowerCase()),
      `Coverage manifest gap in ${span.id} (${span.sourceSection}): missing token "${tok}"`
    );
  }
}

// 6. Cleanliness check (zero Computer Architecture leaks)
const forbidden = ['Flynn', 'Von Neumann', 'Booth', 'MIMD', 'Cache Coherence'];
for (const term of forbidden) {
  assert.ok(!corpus.includes(term), `Unexpected stray Computer Architecture term found: ${term}`);
}

console.log(
  `VERIFIED: ${UNITS.length} units | ${PYQ_BANK.length} PYQs & Practice (${ga2025.length}A+${gb2025.length}B+${gc2025.length}C 2025, ${pyq2026.length} 2026 HM-HU501, ${prac.length} Practice) | ${COVERAGE_MANIFEST.length} manifest spans | ${Object.keys(COMMONS_WEB_VISUALS).length} Commons diagrams | ${SOURCE_WEB_REFERENCES.length} web refs`
);
