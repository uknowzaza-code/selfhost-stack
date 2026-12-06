import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { AFFILIATE_TAG_PLACEHOLDER } from '@/lib/monetization';
import { ItemSchema, ItemsArraySchema } from '@/lib/schema';

const ROOT_DIR = process.cwd();
const ITEMS_PATH = path.join(ROOT_DIR, 'data', 'items.json');

const EXPECTED_KEYS = [
  'affiliate_url',
  'category',
  'cons',
  'id',
  'last_updated',
  'pros',
  'source_url',
  'summary',
  'title',
] as const;

const ISO_DATE_PATTERN =
  /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2}))?$/;

describe('data/items.json schema validation', () => {
  it('exists and conforms to ItemsArraySchema with at least 20 items', () => {
    expect(fs.existsSync(ITEMS_PATH)).toBe(true);
    const rawJson = fs.readFileSync(ITEMS_PATH, 'utf8');
    const parsedUnknown: unknown = JSON.parse(rawJson);

    const parsed = ItemsArraySchema.safeParse(parsedUnknown);
    expect(parsed.success).toBe(true);
    if (!parsed.success) return;

    expect(parsed.data.length).toBeGreaterThanOrEqual(20);
  });

  it('enforces exact strict 9 keys, unique IDs, https URLs, affiliate placeholder, and ISO dates', () => {
    const rawJson = fs.readFileSync(ITEMS_PATH, 'utf8');
    const rawItems = JSON.parse(rawJson) as Record<string, unknown>[];

    const seenIds = new Set<string>();

    for (const rawItem of rawItems) {
      const keys = Object.keys(rawItem).sort();
      expect(keys).toEqual([...EXPECTED_KEYS]);

      const parsed = ItemSchema.safeParse(rawItem);
      expect(parsed.success).toBe(true);
      if (!parsed.success) continue;

      const item = parsed.data;
      expect(seenIds.has(item.id)).toBe(false);
      seenIds.add(item.id);

      expect(item.pros.length).toBeGreaterThanOrEqual(1);
      expect(item.cons.length).toBeGreaterThanOrEqual(1);

      expect(item.source_url.startsWith('https://')).toBe(true);
      expect(() => new URL(item.source_url)).not.toThrow();

      expect(item.affiliate_url.startsWith('https://')).toBe(true);
      expect(() => new URL(item.affiliate_url)).not.toThrow();
      expect(item.affiliate_url).toContain(AFFILIATE_TAG_PLACEHOLDER);

      expect(ISO_DATE_PATTERN.test(item.last_updated)).toBe(true);
      expect(Number.isNaN(Date.parse(item.last_updated))).toBe(false);
    }

    expect(seenIds.size).toBe(rawItems.length);
  });

  it('rejects malformed items missing required fields or invalid URLs', () => {
    const invalidItem = {
      id: 'broken-tool',
      title: 'Broken Tool',
      category: 'Workflow Automation',
      summary: 'Missing fields and invalid url',
      pros: ['Fast'],
      cons: ['Complex'],
      source_url: 'http://insecure.example.com',
      affiliate_url: 'https://example.com/no-placeholder',
      last_updated: 'not-a-date',
    };

    const result = ItemSchema.safeParse(invalidItem);
    expect(result.success).toBe(false);
  });
});
