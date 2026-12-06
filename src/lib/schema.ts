import { z } from 'zod';

export const AFFILIATE_TAG_PLACEHOLDER = 'AFFILIATE_TAG_PLACEHOLDER';

export const DIRECTORY_CATEGORIES = [
  'Workflow Automation',
  'AI & LLM Hosting',
  'Media & Photos',
  'Productivity & Knowledge',
  'Analytics & Monitoring',
  'Developer PaaS & Cloud',
] as const;

const ISO_TIMESTAMP_REGEX =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;

export const ItemSchema = z
  .object({
    id: z.string().min(1, 'id must be a non-empty string'),
    title: z.string().min(1, 'title must be a non-empty string'),
    category: z.string().min(1, 'category must be a non-empty string'),
    summary: z.string().min(1, 'summary must be a non-empty string'),
    pros: z.array(z.string().min(1)).min(1, 'pros must contain at least one entry'),
    cons: z.array(z.string().min(1)).min(1, 'cons must contain at least one entry'),
    source_url: z
      .string()
      .url('source_url must be a valid URL')
      .refine((url) => url.startsWith('https://'), {
        message: 'source_url must use https://',
      }),
    affiliate_url: z
      .string()
      .url('affiliate_url must be a valid URL')
      .refine(
        (url) => url.startsWith('https://') && url.includes(AFFILIATE_TAG_PLACEHOLDER),
        {
          message: `affiliate_url must use https:// and contain ${AFFILIATE_TAG_PLACEHOLDER}`,
        }
      ),
    last_updated: z
      .string()
      .refine(
        (value) => ISO_TIMESTAMP_REGEX.test(value) && !Number.isNaN(Date.parse(value)),
        {
          message: 'last_updated must be a valid ISO 8601 timestamp',
        }
      ),
  })
  .strict();

export const ItemsArraySchema = z
  .array(ItemSchema)
  .min(20, 'Directory must contain at least 20 items')
  .superRefine((items, ctx) => {
    const seen = new Set<string>();
    items.forEach((item, index) => {
      if (seen.has(item.id)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: [index, 'id'],
          message: `Duplicate item id: "${item.id}"`,
        });
      }
      seen.add(item.id);
    });
  });

export type DirectoryItem = z.infer<typeof ItemSchema>;

export interface CategoryInfo {
  name: string;
  slug: string;
  count: number;
  description: string;
}

const YamlDateSchema = z
  .union([z.string().min(1), z.date()])
  .transform((value) => (value instanceof Date ? value.toISOString().slice(0, 10) : value));

export const GuideFrontmatterSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().min(1),
  category: z.string().min(1),
  publishedAt: YamlDateSchema,
  updatedAt: YamlDateSchema,
  featuredToolIds: z.array(z.string().min(1)).default([]),
});

export type GuideFrontmatter = z.infer<typeof GuideFrontmatterSchema>;

export interface GuideEntry {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  featuredToolIds: string[];
  frontmatter: GuideFrontmatter;
  content: string;
  html: string;
}
