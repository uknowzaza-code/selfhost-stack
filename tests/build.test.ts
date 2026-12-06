import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { AFFILIATE_TAG_PLACEHOLDER } from '@/lib/monetization';

const ROOT_DIR = process.cwd();
const OUT_DIR = path.join(ROOT_DIR, 'out');

function collectIndexPages(baseDir: string): string[] {
  if (!fs.existsSync(baseDir)) {
    return [];
  }
  const entries = fs.readdirSync(baseDir, { withFileTypes: true });
  const pages: string[] = [];
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const indexPath = path.join(baseDir, entry.name, 'index.html');
    if (fs.existsSync(indexPath)) {
      pages.push(indexPath);
    }
  }
  return pages;
}

describe('out/ static export build verification', () => {
  it('generates out/index.html, out/sitemap.xml, and out/robots.txt', () => {
    const indexPath = path.join(OUT_DIR, 'index.html');
    const sitemapPath = path.join(OUT_DIR, 'sitemap.xml');
    const robotsPath = path.join(OUT_DIR, 'robots.txt');

    expect(fs.existsSync(indexPath)).toBe(true);
    expect(fs.existsSync(sitemapPath)).toBe(true);
    expect(fs.existsSync(robotsPath)).toBe(true);

    const indexHtml = fs.readFileSync(indexPath, 'utf8');
    expect(indexHtml).toContain('data-ad-slot');
    expect(indexHtml).toContain(AFFILIATE_TAG_PLACEHOLDER);

    const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
    expect(sitemapXml).toContain('<urlset');
    expect(sitemapXml).toContain('/tools/');
    expect(sitemapXml).toContain('/best/');
    expect(sitemapXml).toContain('/guides/');

    const robotsTxt = fs.readFileSync(robotsPath, 'utf8');
    expect(robotsTxt.toLowerCase()).toContain('user-agent:');
    expect(robotsTxt.toLowerCase()).toContain('sitemap:');
  });

  it('generates >= 20 tool pages, >= 5 category pages, and >= 2 guide pages with monetization markers', () => {
    const toolPages = collectIndexPages(path.join(OUT_DIR, 'tools'));
    const bestPages = collectIndexPages(path.join(OUT_DIR, 'best'));
    const guidePages = collectIndexPages(path.join(OUT_DIR, 'guides'));

    expect(toolPages.length).toBeGreaterThanOrEqual(20);
    expect(bestPages.length).toBeGreaterThanOrEqual(5);
    expect(guidePages.length).toBeGreaterThanOrEqual(2);

    for (const pagePath of [...toolPages, ...bestPages, ...guidePages]) {
      const html = fs.readFileSync(pagePath, 'utf8');
      expect(html).toContain('data-ad-slot');
      expect(html).toContain(AFFILIATE_TAG_PLACEHOLDER);
    }
  });
});
