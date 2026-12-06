import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { describe, expect, it } from 'vitest';
import { AFFILIATE_TAG_PLACEHOLDER } from '@/lib/monetization';

const ROOT_DIR = process.cwd();
const NICHE_PLAN_PATH = path.join(ROOT_DIR, 'NICHE_PLAN.md');
const SKILL_PATH = path.join(
  ROOT_DIR,
  '.agents',
  'skills',
  'autopilot-growth',
  'SKILL.md',
);
const GUIDES_DIR = path.join(ROOT_DIR, 'content', 'guides');
const ITEMS_PATH = path.join(ROOT_DIR, 'data', 'items.json');

describe('NICHE_PLAN.md, autopilot-growth skill, and SEO guides', () => {
  it('NICHE_PLAN.md exists with all 5 scored niches, rubric, monetization rationale, and GitHub API URL', () => {
    expect(fs.existsSync(NICHE_PLAN_PATH)).toBe(true);
    const content = fs.readFileSync(NICHE_PLAN_PATH, 'utf8');

    expect(content).toContain('Self-Hosted Open-Source SaaS Alternatives');
    expect(content).toContain('AI Models & LLM API Directory');
    expect(content).toContain('MCP Servers Directory');
    expect(content).toContain('PC Gaming Deals Tracker');
    expect(content).toContain('DeFi Yield Tracker');
    expect(content).toContain('28.5');
    expect(content).toContain(
      'https://api.github.com/search/repositories?q=topic:self-hosted+stars:>5000&sort=stars&order=desc&per_page=50',
    );
    expect(content).toContain(AFFILIATE_TAG_PLACEHOLDER);
  });

  it('.agents/skills/autopilot-growth/SKILL.md exists with valid frontmatter and automation workflow', () => {
    expect(fs.existsSync(SKILL_PATH)).toBe(true);
    const raw = fs.readFileSync(SKILL_PATH, 'utf8');
    const parsed = matter(raw);

    expect(parsed.data.name).toBe('autopilot-growth');
    expect(typeof parsed.data.description).toBe('string');
    expect((parsed.data.description as string).length).toBeGreaterThan(10);

    expect(parsed.content).toContain('scripts/sync-data.mjs');
    expect(parsed.content).toContain('validate:data');
    expect(parsed.content).toContain('validate:content');
    expect(parsed.content).toContain('npm test');
    expect(parsed.content).toContain('npm run build');
    expect(parsed.content).toContain(AFFILIATE_TAG_PLACEHOLDER);
    expect(parsed.content).toContain('CRON_TZ=Asia/Bangkok');
    expect(parsed.content).toContain('automation-errors.log');
  });

  it('content/guides/*.md exist with valid frontmatter, internal links, and AFFILIATE_TAG_PLACEHOLDER', () => {
    expect(fs.existsSync(GUIDES_DIR)).toBe(true);
    const files = fs
      .readdirSync(GUIDES_DIR)
      .filter((name) => name.endsWith('.md'))
      .sort();

    expect(files.length).toBeGreaterThanOrEqual(3);

    const rawItems = JSON.parse(fs.readFileSync(ITEMS_PATH, 'utf8')) as Array<{
      id: string;
    }>;
    const validIds = new Set(rawItems.map((item) => item.id));

    for (const fileName of files) {
      const fullPath = path.join(GUIDES_DIR, fileName);
      const raw = fs.readFileSync(fullPath, 'utf8');
      const parsed = matter(raw);
      const data = parsed.data as Record<string, unknown>;
      const expectedSlug = fileName.replace(/\.md$/, '');

      expect(typeof data.title).toBe('string');
      expect((data.title as string).length).toBeGreaterThan(5);
      expect(data.slug).toBe(expectedSlug);
      expect(typeof data.description).toBe('string');
      expect(typeof data.category).toBe('string');
      expect(typeof data.publishedAt).toBe('string');
      expect(typeof data.updatedAt).toBe('string');
      expect(Array.isArray(data.featuredToolIds)).toBe(true);

      const featuredIds = data.featuredToolIds as unknown[];
      expect(featuredIds.length).toBeGreaterThan(0);
      for (const toolId of featuredIds) {
        expect(typeof toolId).toBe('string');
        expect(validIds.has(toolId as string)).toBe(true);
      }

      expect(parsed.content).toMatch(/\/tools\/[a-z0-9-]+/);
      expect(parsed.content).toMatch(/\/best\/[a-z0-9-]+/);
      expect(parsed.content).toContain('|');
      expect(parsed.content).toContain(AFFILIATE_TAG_PLACEHOLDER);
    }
  });
});
