import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';
import {
  GuideFrontmatterSchema,
  ItemsArraySchema,
  type CategoryInfo,
  type DirectoryItem,
  type GuideEntry,
} from './schema';

const ITEMS_PATH = path.join(process.cwd(), 'data', 'items.json');
const GUIDES_DIR = path.join(process.cwd(), 'content', 'guides');

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  'Workflow Automation':
    'Open-source workflow engines, low-code internal tool builders, and self-hosted automation platforms replacing Zapier and Make.',
  'AI & LLM Hosting':
    'Self-hosted chat UIs, local model runners, RAG servers, and LLM gateways that keep prompts and weights on your own hardware.',
  'Media & Photos':
    'Private photo libraries, music streaming apps, and web/media archiving platforms built to replace cloud storage subscriptions.',
  'Productivity & Knowledge':
    'Local-first note apps, collaborative wikis, PDF utilities, and bookmark managers you own and control.',
  'Analytics & Monitoring':
    'Privacy-first web analytics, uptime monitors, OpenTelemetry observability suites, and real-time dashboards.',
  'Developer PaaS & Cloud':
    'Self-hostable PaaS control panels, Git servers, backend-as-a-service platforms, and homelab infrastructure tooling.',
};

export function slugifyCategory(category: string): string {
  return category
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getAllItems(): DirectoryItem[] {
  const raw = fs.readFileSync(ITEMS_PATH, 'utf8');
  const parsed: unknown = JSON.parse(raw);
  return ItemsArraySchema.parse(parsed);
}

export function getItemById(id: string): DirectoryItem | undefined {
  return getAllItems().find((item) => item.id === id);
}

export function getAllCategories(): CategoryInfo[] {
  const items = getAllItems();
  const counts = new Map<string, number>();

  for (const item of items) {
    counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
  }

  return Array.from(counts.entries())
    .map(([name, count]) => ({
      name,
      slug: slugifyCategory(name),
      count,
      description:
        CATEGORY_DESCRIPTIONS[name] ??
        `Curated self-hosted open-source ${name} tools with deployment pros, cons, and VPS hosting options.`,
    }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function getCategoryBySlug(
  slug: string
): (CategoryInfo & { items: DirectoryItem[] }) | undefined {
  const category = getAllCategories().find((entry) => entry.slug === slug);
  if (!category) {
    return undefined;
  }

  const items = getAllItems().filter((item) => slugifyCategory(item.category) === slug);
  return {
    ...category,
    items,
  };
}

export function getRelatedItems(
  itemOrId: DirectoryItem | string,
  limit = 4
): DirectoryItem[] {
  const items = getAllItems();
  const target =
    typeof itemOrId === 'string'
      ? items.find((entry) => entry.id === itemOrId)
      : itemOrId;

  if (!target || limit <= 0) {
    return [];
  }

  return items
    .filter((entry) => entry.id !== target.id && entry.category === target.category)
    .slice(0, limit);
}

export function getAllGuides(): GuideEntry[] {
  if (!fs.existsSync(GUIDES_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(GUIDES_DIR)
    .filter((file) => file.endsWith('.md'))
    .sort();

  const guides = files.map((fileName) => {
    const filePath = path.join(GUIDES_DIR, fileName);
    const raw = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(raw);
    const frontmatter = GuideFrontmatterSchema.parse({
      ...data,
      slug: typeof data.slug === 'string' && data.slug.length > 0
        ? data.slug
        : fileName.replace(/\.md$/i, ''),
    });

    const html = marked.parse(content, { async: false });
    if (typeof html !== 'string') {
      throw new Error(`Expected synchronous HTML output for guide ${fileName}`);
    }

    return {
      slug: frontmatter.slug,
      title: frontmatter.title,
      description: frontmatter.description,
      category: frontmatter.category,
      publishedAt: frontmatter.publishedAt,
      updatedAt: frontmatter.updatedAt,
      featuredToolIds: frontmatter.featuredToolIds,
      frontmatter,
      content,
      html,
    };
  });

  return guides.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getGuideBySlug(slug: string): GuideEntry | undefined {
  return getAllGuides().find((guide) => guide.slug === slug);
}
