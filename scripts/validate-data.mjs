import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT_DIR = resolve(__dirname, '..');
const DATA_FILE = resolve(ROOT_DIR, 'data', 'items.json');

const EXPECTED_KEYS = [
  'id',
  'title',
  'category',
  'summary',
  'pros',
  'cons',
  'source_url',
  'affiliate_url',
  'last_updated',
];

const AFFILIATE_PLACEHOLDER = 'AFFILIATE_TAG_PLACEHOLDER';
const MIN_ITEMS = 20;
const ISO_REGEX = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function isValidHttpsUrl(value) {
  if (!isNonEmptyString(value) || !value.startsWith('https://')) {
    return false;
  }
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateData() {
  if (!existsSync(DATA_FILE)) {
    throw new Error(`Missing data file: ${DATA_FILE}`);
  }

  const raw = readFileSync(DATA_FILE, 'utf8');
  const items = JSON.parse(raw);

  if (!Array.isArray(items)) {
    throw new Error('data/items.json must contain a top-level JSON array.');
  }

  const errors = [];
  if (items.length < MIN_ITEMS) {
    errors.push(`Expected at least ${MIN_ITEMS} items, found ${items.length}.`);
  }

  const seenIds = new Set();
  const expectedKeySet = new Set(EXPECTED_KEYS);
  const categoryCounts = new Map();

  items.forEach((item, index) => {
    const label = `Item[${index}] (${item?.id ?? 'unknown'})`;

    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      errors.push(`${label}: must be a plain object.`);
      return;
    }

    const keys = Object.keys(item);
    const missing = EXPECTED_KEYS.filter((k) => !Object.prototype.hasOwnProperty.call(item, k));
    const extra = keys.filter((k) => !expectedKeySet.has(k));

    if (missing.length > 0) {
      errors.push(`${label}: missing keys [${missing.join(', ')}].`);
    }
    if (extra.length > 0) {
      errors.push(`${label}: unexpected extra keys [${extra.join(', ')}].`);
    }

    if (!isNonEmptyString(item.id)) {
      errors.push(`${label}: id must be a non-empty string.`);
    } else if (seenIds.has(item.id)) {
      errors.push(`${label}: duplicate id "${item.id}".`);
    } else {
      seenIds.add(item.id);
    }

    if (!isNonEmptyString(item.title)) {
      errors.push(`${label}: title must be a non-empty string.`);
    }
    if (!isNonEmptyString(item.category)) {
      errors.push(`${label}: category must be a non-empty string.`);
    } else {
      categoryCounts.set(item.category, (categoryCounts.get(item.category) ?? 0) + 1);
    }
    if (!isNonEmptyString(item.summary)) {
      errors.push(`${label}: summary must be a non-empty string.`);
    }

    if (!Array.isArray(item.pros) || item.pros.length === 0 || !item.pros.every(isNonEmptyString)) {
      errors.push(`${label}: pros must be a non-empty array of non-empty strings.`);
    }
    if (!Array.isArray(item.cons) || item.cons.length === 0 || !item.cons.every(isNonEmptyString)) {
      errors.push(`${label}: cons must be a non-empty array of non-empty strings.`);
    }

    if (!isValidHttpsUrl(item.source_url)) {
      errors.push(`${label}: source_url must be a valid https:// URL.`);
    }
    if (!isValidHttpsUrl(item.affiliate_url)) {
      errors.push(`${label}: affiliate_url must be a valid https:// URL.`);
    } else if (!item.affiliate_url.includes(AFFILIATE_PLACEHOLDER)) {
      errors.push(`${label}: affiliate_url must contain ${AFFILIATE_PLACEHOLDER}.`);
    }

    if (
      !isNonEmptyString(item.last_updated) ||
      !ISO_REGEX.test(item.last_updated) ||
      Number.isNaN(Date.parse(item.last_updated))
    ) {
      errors.push(`${label}: last_updated must be a valid ISO 8601 timestamp.`);
    }
  });

  if (errors.length > 0) {
    for (const err of errors) {
      console.error(`ERROR: ${err}`);
    }
    process.exit(1);
  }

  console.log(`PASS: Validated ${items.length} items across ${categoryCounts.size} categories.`);
  for (const [category, count] of categoryCounts.entries()) {
    console.log(`  - ${category}: ${count}`);
  }
}

if (process.argv[1] && resolve(process.argv[1]) === __filename) {
  try {
    validateData();
  } catch (error) {
    console.error(`ERROR: ${error instanceof Error ? error.message : String(error)}`);
    process.exit(1);
  }
}
