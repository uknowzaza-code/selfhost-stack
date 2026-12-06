import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT_DIR = resolve(__dirname, '..');
const DATA_FILE = resolve(ROOT_DIR, 'data', 'items.json');
const GUIDES_DIR = resolve(ROOT_DIR, 'content', 'guides');
const SKILL_FILE = resolve(ROOT_DIR, '.agents', 'skills', 'autopilot-growth', 'SKILL.md');

const AFFILIATE_PLACEHOLDER = 'AFFILIATE_TAG_PLACEHOLDER';
const MIN_GUIDES = 3;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

const REQUIRED_SKILL_MARKERS = [
  'scripts/sync-data.mjs',
  'https://api.github.com/search/repositories?q=topic:self-hosted+stars:>5000&sort=stars&order=desc&per_page=50',
  'validate:data',
  'validate:content',
  'npm test',
  'npm run build',
  AFFILIATE_PLACEHOLDER,
  'CRON_TZ=Asia/Bangkok',
  'automation-errors.log',
];

function slugifyCategory(category) {
  return category
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function unquoteYamlScalar(raw) {
  const trimmed = raw.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function parseFrontmatter(markdown, filePath) {
  const normalized = markdown.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    throw new Error(`${filePath}: missing opening YAML frontmatter delimiter '---'.`);
  }

  const endIdx = normalized.indexOf('\n---\n', 4);
  if (endIdx === -1) {
    throw new Error(`${filePath}: missing closing YAML frontmatter delimiter '---'.`);
  }

  const rawFrontmatter = normalized.slice(4, endIdx);
  const body = normalized.slice(endIdx + 5);
  const data = {};
  let currentListKey = null;

  for (const line of rawFrontmatter.split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) {
      continue;
    }

    const listMatch = line.match(/^\s*-\s+(.+)$/);
    if (listMatch) {
      if (!currentListKey || !Array.isArray(data[currentListKey])) {
        throw new Error(`${filePath}: unexpected YAML list item "${line}".`);
      }
      data[currentListKey].push(unquoteYamlScalar(listMatch[1]));
      continue;
    }

    const kvMatch = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!kvMatch) {
      throw new Error(`${filePath}: invalid YAML frontmatter line "${line}".`);
    }

    const key = kvMatch[1];
    const value = kvMatch[2].trim();
    currentListKey = null;

    if (value === '') {
      data[key] = [];
      currentListKey = key;
    } else if (value.startsWith('[') && value.endsWith(']')) {
      const inner = value.slice(1, -1).trim();
      data[key] = inner
        ? inner.split(',').map((entry) => unquoteYamlScalar(entry))
        : [];
    } else {
      data[key] = unquoteYamlScalar(value);
    }
  }

  return { data, body };
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function validateSkillFile(errors) {
  if (!existsSync(SKILL_FILE)) {
    errors.push(`Missing skill file: ${SKILL_FILE}`);
    return;
  }

  const raw = readFileSync(SKILL_FILE, 'utf8');
  let parsed;
  try {
    parsed = parseFrontmatter(raw, SKILL_FILE);
  } catch (err) {
    errors.push(err instanceof Error ? err.message : String(err));
    return;
  }

  if (parsed.data.name !== 'autopilot-growth') {
    errors.push(`${SKILL_FILE}: frontmatter name must be "autopilot-growth".`);
  }
  if (!isNonEmptyString(parsed.data.description) || parsed.data.description.length < 10) {
    errors.push(`${SKILL_FILE}: frontmatter description must be at least 10 characters.`);
  }

  for (const marker of REQUIRED_SKILL_MARKERS) {
    if (!parsed.body.includes(marker)) {
      errors.push(`${SKILL_FILE}: missing required workflow instruction "${marker}".`);
    }
  }
}

function loadCatalog(errors) {
  if (!existsSync(DATA_FILE)) {
    errors.push(`Missing data file: ${DATA_FILE}`);
    return null;
  }

  const items = JSON.parse(readFileSync(DATA_FILE, 'utf8'));
  if (!Array.isArray(items) || items.length === 0) {
    errors.push(`${DATA_FILE}: must contain a non-empty array of items.`);
    return null;
  }

  const toolIds = new Set();
  const categories = new Set();
  const categorySlugs = new Set();

  for (const item of items) {
    if (isNonEmptyString(item?.id)) {
      toolIds.add(item.id);
    }
    if (isNonEmptyString(item?.category)) {
      categories.add(item.category);
      categorySlugs.add(slugifyCategory(item.category));
    }
  }

  return { toolIds, categories, categorySlugs };
}

function validateGuides(catalog, errors) {
  if (!existsSync(GUIDES_DIR)) {
    errors.push(`Missing guides directory: ${GUIDES_DIR}`);
    return 0;
  }

  const files = readdirSync(GUIDES_DIR)
    .filter((name) => name.endsWith('.md'))
    .sort();

  if (files.length < MIN_GUIDES) {
    errors.push(`Expected at least ${MIN_GUIDES} guides in ${GUIDES_DIR}, found ${files.length}.`);
  }

  const seenSlugs = new Set();

  for (const fileName of files) {
    const filePath = resolve(GUIDES_DIR, fileName);
    const expectedSlug = fileName.replace(/\.md$/i, '');
    const raw = readFileSync(filePath, 'utf8');

    let parsed;
    try {
      parsed = parseFrontmatter(raw, filePath);
    } catch (err) {
      errors.push(err instanceof Error ? err.message : String(err));
      continue;
    }

    const { data, body } = parsed;

    if (!isNonEmptyString(data.title) || data.title.length <= 5) {
      errors.push(`${fileName}: frontmatter title must be a non-empty string (> 5 chars).`);
    }
    if (data.slug !== expectedSlug) {
      errors.push(`${fileName}: frontmatter slug "${data.slug}" must match filename "${expectedSlug}".`);
    } else if (seenSlugs.has(data.slug)) {
      errors.push(`${fileName}: duplicate guide slug "${data.slug}".`);
    } else {
      seenSlugs.add(data.slug);
    }

    if (!isNonEmptyString(data.description) || data.description.length < 30) {
      errors.push(`${fileName}: frontmatter description must be a descriptive string (>= 30 chars).`);
    }
    if (!isNonEmptyString(data.category)) {
      errors.push(`${fileName}: frontmatter category must be a non-empty string.`);
    } else if (catalog && !catalog.categories.has(data.category)) {
      errors.push(`${fileName}: frontmatter category "${data.category}" not found in data/items.json.`);
    }

    if (!isNonEmptyString(data.publishedAt) || !DATE_REGEX.test(data.publishedAt)) {
      errors.push(`${fileName}: frontmatter publishedAt must use YYYY-MM-DD format.`);
    }
    if (!isNonEmptyString(data.updatedAt) || !DATE_REGEX.test(data.updatedAt)) {
      errors.push(`${fileName}: frontmatter updatedAt must use YYYY-MM-DD format.`);
    }

    if (!Array.isArray(data.featuredToolIds) || data.featuredToolIds.length === 0) {
      errors.push(`${fileName}: frontmatter featuredToolIds must be a non-empty array.`);
    } else if (catalog) {
      for (const toolId of data.featuredToolIds) {
        if (!catalog.toolIds.has(toolId)) {
          errors.push(`${fileName}: featuredToolId "${toolId}" does not exist in data/items.json.`);
        }
        if (!body.includes(`/tools/${toolId}`)) {
          errors.push(`${fileName}: featuredToolId "${toolId}" is missing internal link /tools/${toolId}.`);
        }
      }
    }

    const toolLinkMatches = [...body.matchAll(/\/tools\/([a-z0-9-]+)/g)];
    if (toolLinkMatches.length === 0) {
      errors.push(`${fileName}: must contain at least one internal /tools/<id> link.`);
    } else if (catalog) {
      for (const match of toolLinkMatches) {
        if (!catalog.toolIds.has(match[1])) {
          errors.push(`${fileName}: internal link /tools/${match[1]} references unknown tool ID.`);
        }
      }
    }

    const categoryLinkMatches = [...body.matchAll(/\/best\/([a-z0-9-]+)/g)];
    if (categoryLinkMatches.length === 0) {
      errors.push(`${fileName}: must contain at least one internal /best/<category-slug> link.`);
    } else if (catalog) {
      for (const match of categoryLinkMatches) {
        if (!catalog.categorySlugs.has(match[1])) {
          errors.push(`${fileName}: internal link /best/${match[1]} references unknown category slug.`);
        }
      }
    }

    if (!body.includes('|')) {
      errors.push(`${fileName}: must include a Markdown comparison table.`);
    }
    if (!/\bpros\b/i.test(body) || !/\bcons\b/i.test(body)) {
      errors.push(`${fileName}: must include Pros and Cons sections.`);
    }

    const affiliateLinkRegex = new RegExp(`https:\\/\\/[^\\s)\\]]*${AFFILIATE_PLACEHOLDER}`);
    if (!affiliateLinkRegex.test(body)) {
      errors.push(`${fileName}: must include an https:// affiliate CTA link containing ${AFFILIATE_PLACEHOLDER}.`);
    }
  }

  return files.length;
}

export function validateContent() {
  const errors = [];
  validateSkillFile(errors);
  const catalog = loadCatalog(errors);
  const guideCount = validateGuides(catalog, errors);

  if (errors.length > 0) {
    for (const err of errors) {
      console.error(`ERROR: ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `PASS: Validated .agents/skills/autopilot-growth/SKILL.md and ${guideCount} guides against ${catalog.toolIds.size} tools and ${catalog.categories.size} categories.`
  );
}

if (process.argv[1] && resolve(process.argv[1]) === __filename) {
  try {
    validateContent();
  } catch (error) {
    console.error(`ERROR: ${error instanceof Error ? error.message : String(error)}`);
    process.exit(1);
  }
}
