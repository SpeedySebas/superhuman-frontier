import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const schemaPath = path.join(rootDir, 'data', 'schema.json');
const dataPath = path.join(rootDir, 'data', 'categories.yaml');

const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));
const dataset = yaml.load(fs.readFileSync(dataPath, 'utf8'));

const ajv = new Ajv2020({ allErrors: true, strict: false });
addFormats(ajv);
const validate = ajv.compile(schema);

const errors = [];

if (!validate(dataset)) {
  for (const err of validate.errors ?? []) {
    errors.push(`Schema error at ${err.instancePath || '/'}: ${err.message}`);
  }
}

const categories = dataset?.categories ?? [];
const ids = new Set();
const slugs = new Set();
const fallenIds = new Set();
const unsolvedIds = new Set();
const fallenNumbers = new Set();
const unsolvedNumbers = new Set();

let fallenCount = 0;
let unsolvedCount = 0;
let contestedCount = 0;

for (const cat of categories) {
  if (ids.has(cat.id)) errors.push(`Duplicate id: ${cat.id}`);
  ids.add(cat.id);

  if (slugs.has(cat.slug)) errors.push(`Duplicate slug: ${cat.slug}`);
  slugs.add(cat.slug);

  if (cat.status === 'fallen') {
    fallenCount += 1;
    fallenIds.add(cat.id);
    if (fallenNumbers.has(cat.canonical_number)) {
      errors.push(`Duplicate fallen canonical_number: ${cat.canonical_number}`);
    }
    fallenNumbers.add(cat.canonical_number);

    if (!Array.isArray(cat.proof_tiers) || !cat.proof_tiers.includes(cat.proof_tier)) {
      errors.push(`${cat.id}: primary proof_tier "${cat.proof_tier}" must appear in proof_tiers`);
    }
  } else if (cat.status === 'unsolved') {
    unsolvedCount += 1;
    unsolvedIds.add(cat.id);
    if (unsolvedNumbers.has(cat.canonical_number)) {
      errors.push(`Duplicate unsolved canonical_number: ${cat.canonical_number}`);
    }
    unsolvedNumbers.add(cat.canonical_number);

    if (
      (cat.canonical_number === 12 || cat.canonical_number === 14) &&
      cat.threat_level !== 'high'
    ) {
      errors.push(`${cat.id}: canonical #${cat.canonical_number} must have threat_level "high"`);
    }
    if (
      cat.canonical_number !== 12 &&
      cat.canonical_number !== 14 &&
      cat.threat_level === 'high'
    ) {
      errors.push(`${cat.id}: only canonical #12 and #14 should have threat_level "high"`);
    }
  } else if (cat.status === 'contested') {
    contestedCount += 1;
  }
}

// Verify summary counts match actual dataset counts
const summary = dataset?.summary ?? {};
if (summary.total !== categories.length) {
  errors.push(`summary.total (${summary.total}) !== categories.length (${categories.length})`);
}
if (summary.fallen !== fallenCount) {
  errors.push(`summary.fallen (${summary.fallen}) !== actual fallen count (${fallenCount})`);
}
if (summary.unsolved !== unsolvedCount) {
  errors.push(`summary.unsolved (${summary.unsolved}) !== actual unsolved count (${unsolvedCount})`);
}
if (summary.contested !== contestedCount) {
  errors.push(
    `summary.contested (${summary.contested}) !== actual contested count (${contestedCount})`
  );
}

// Verify canonical numbering continuity
for (let i = 1; i <= fallenCount; i += 1) {
  if (!fallenNumbers.has(i)) errors.push(`Missing fallen canonical_number ${i}`);
}
for (let i = 1; i <= unsolvedCount; i += 1) {
  if (!unsolvedNumbers.has(i)) errors.push(`Missing unsolved canonical_number ${i}`);
}

// Verify cross-links
for (const cat of categories) {
  if (cat.status === 'fallen') {
    if (!unsolvedIds.has(cat.adjacent_unsolved_id)) {
      errors.push(
        `${cat.id}: adjacent_unsolved_id "${cat.adjacent_unsolved_id}" does not resolve to an unsolved category`
      );
    }
  }
  if (cat.status === 'unsolved') {
    for (const carveOut of cat.explicit_carve_outs ?? []) {
      if (carveOut.fallen_id && !fallenIds.has(carveOut.fallen_id)) {
        errors.push(
          `${cat.id}: explicit_carve_outs fallen_id "${carveOut.fallen_id}" does not resolve to a fallen category`
        );
      }
    }
  }
}

// Verify unique citation URLs and optional live HTTP checks
const allCitationUrls = new Set();
for (const cat of categories) {
  for (const cite of cat.citations ?? []) {
    allCitationUrls.add(cite.url);
  }
}

if (process.argv.includes('--check-links')) {
  for (const url of allCitationUrls) {
    try {
      const res = await fetch(url, {
        method: 'GET',
        headers: { 'User-Agent': 'superhuman-frontier-validator/1.0' }
      });
      if (res.status < 200 || res.status >= 400) {
        errors.push(`Citation URL returned HTTP ${res.status}: ${url}`);
      }
    } catch (err) {
      errors.push(`Citation URL check failed for ${url}: ${err.message}`);
    }
  }
}

if (errors.length > 0) {
  console.error(`Validation FAILED with ${errors.length} error(s):`);
  for (const e of errors) {
    console.error(`  - ${e}`);
  }
  process.exit(1);
}

console.log(
  `Validation PASSED: ${categories.length} categories (${fallenCount} fallen, ${unsolvedCount} unsolved, ${contestedCount} contested), ${allCitationUrls.size} unique citation URLs, all cross-links valid.`
);
