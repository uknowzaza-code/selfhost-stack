import type { MetadataRoute } from 'next';
import { getAllCategories, getAllGuides, getAllItems } from '@/lib/data';
import { SITE_URL } from '@/lib/monetization';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const items = getAllItems();
  const categories = getAllCategories();
  const guides = getAllGuides();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/guides/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((category) => ({
    url: `${SITE_URL}/best/${category.slug}/`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const toolRoutes: MetadataRoute.Sitemap = items.map((item) => ({
    url: `${SITE_URL}/tools/${item.id}/`,
    lastModified: new Date(item.last_updated),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const guideRoutes: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: `${SITE_URL}/guides/${guide.slug}/`,
    lastModified: new Date(guide.updatedAt),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  return [...staticRoutes, ...categoryRoutes, ...toolRoutes, ...guideRoutes];
}
