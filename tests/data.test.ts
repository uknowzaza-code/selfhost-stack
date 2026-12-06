import { afterEach, describe, expect, it } from 'vitest';
import {
  getAllCategories,
  getAllGuides,
  getAllItems,
  getCategoryBySlug,
  getGuideBySlug,
  getItemById,
  getRelatedItems,
} from '@/lib/data';
import {
  AFFILIATE_TAG_PLACEHOLDER,
  resolveAffiliateUrl,
} from '@/lib/monetization';

describe('src/lib/data.ts and monetization helpers', () => {
  const originalAffiliateTag = process.env.NEXT_PUBLIC_AFFILIATE_TAG;

  afterEach(() => {
    if (originalAffiliateTag === undefined) {
      delete process.env.NEXT_PUBLIC_AFFILIATE_TAG;
    } else {
      process.env.NEXT_PUBLIC_AFFILIATE_TAG = originalAffiliateTag;
    }
  });

  it('getAllItems returns >= 20 items and getItemById resolves known and unknown IDs', () => {
    const items = getAllItems();
    expect(items.length).toBeGreaterThanOrEqual(20);

    const first = items[0];
    expect(first).toBeDefined();
    expect(getItemById(first.id)).toEqual(first);
    expect(getItemById('nonexistent-tool-id-9999')).toBeUndefined();
  });

  it('getAllCategories returns >= 5 categories and getCategoryBySlug resolves slugs', () => {
    const categories = getAllCategories();
    expect(categories.length).toBeGreaterThanOrEqual(5);

    const firstCategory = categories[0];
    expect(firstCategory).toBeDefined();
    expect(firstCategory.slug.length).toBeGreaterThan(0);

    const resolved = getCategoryBySlug(firstCategory.slug);
    expect(resolved).toBeDefined();
    expect(resolved?.slug).toBe(firstCategory.slug);
    expect(getCategoryBySlug('nonexistent-category-slug-9999')).toBeUndefined();
  });

  it('getRelatedItems excludes the target item and stays within related items', () => {
    const items = getAllItems();
    const target = items[0];
    const related = getRelatedItems(target.id, 4);

    expect(Array.isArray(related)).toBe(true);
    expect(related.length).toBeGreaterThan(0);
    expect(related.length).toBeLessThanOrEqual(4);
    expect(related.some((entry) => entry.id === target.id)).toBe(false);
  });

  it('getAllGuides returns >= 2 guides and getGuideBySlug resolves known and unknown slugs', () => {
    const guides = getAllGuides();
    expect(guides.length).toBeGreaterThanOrEqual(2);

    const firstGuide = guides[0];
    expect(firstGuide).toBeDefined();
    expect(firstGuide.slug.length).toBeGreaterThan(0);
    expect(firstGuide.title.length).toBeGreaterThan(0);

    const resolved = getGuideBySlug(firstGuide.slug);
    expect(resolved).toBeDefined();
    expect(resolved?.slug).toBe(firstGuide.slug);
    expect(getGuideBySlug('nonexistent-guide-slug-9999')).toBeUndefined();
  });

  it('resolveAffiliateUrl preserves AFFILIATE_TAG_PLACEHOLDER by default and substitutes configured tag', () => {
    delete process.env.NEXT_PUBLIC_AFFILIATE_TAG;
    const rawUrl = `https://www.digitalocean.com/?refcode=${AFFILIATE_TAG_PLACEHOLDER}`;
    expect(resolveAffiliateUrl(rawUrl)).toBe(rawUrl);

    process.env.NEXT_PUBLIC_AFFILIATE_TAG = 'selfhost-partner-42';
    expect(resolveAffiliateUrl(rawUrl)).toBe(
      'https://www.digitalocean.com/?refcode=selfhost-partner-42',
    );
  });

  it('resolveAffiliateUrl preserves existing referral parameters like Railway referralCode', () => {
    delete process.env.NEXT_PUBLIC_AFFILIATE_TAG;
    const railwayUrl = 'https://railway.com?referralCode=lRTzFs';
    expect(resolveAffiliateUrl(railwayUrl)).toBe(railwayUrl);

    process.env.NEXT_PUBLIC_AFFILIATE_TAG = 'ignored-tag';
    expect(resolveAffiliateUrl(railwayUrl)).toBe(railwayUrl);
  });
});
