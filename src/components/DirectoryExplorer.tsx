'use client';

import { useMemo, useState } from 'react';
import { ToolCard } from '@/components/ToolCard';
import type { CategoryInfo, DirectoryItem } from '@/lib/schema';

type SortOption = 'updated' | 'alpha' | 'category';

interface DirectoryExplorerProps {
  items: DirectoryItem[];
  categories: CategoryInfo[];
}

export function DirectoryExplorer({ items, categories }: DirectoryExplorerProps) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('updated');

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const filtered = items.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      const haystack = [
        item.title,
        item.category,
        item.summary,
        ...item.pros,
        ...item.cons,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'alpha') {
        return a.title.localeCompare(b.title);
      }
      if (sortBy === 'category') {
        return a.category.localeCompare(b.category) || a.title.localeCompare(b.title);
      }
      return b.last_updated.localeCompare(a.last_updated);
    });
  }, [items, query, selectedCategory, sortBy]);

  return (
    <section aria-labelledby="directory-heading" className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <label htmlFor="tool-search" className="sr-only">
              Search self-hosted open-source tools
            </label>
            <input
              id="tool-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search tools, features, or SaaS replacements (e.g. Zapier, Ollama, photos, analytics)..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
            />
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="tool-sort" className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Sort
            </label>
            <select
              id="tool-sort"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-slate-100 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
            >
              <option value="updated">Recently Updated</option>
              <option value="alpha">Alphabetical (A–Z)</option>
              <option value="category">Category</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            aria-pressed={selectedCategory === 'all'}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              selectedCategory === 'all'
                ? 'bg-emerald-500 text-slate-950 font-semibold'
                : 'border border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500'
            }`}
          >
            All Tools ({items.length})
          </button>
          {categories.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => setSelectedCategory(category.name)}
              aria-pressed={selectedCategory === category.name}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                selectedCategory === category.name
                  ? 'bg-emerald-500 text-slate-950 font-semibold'
                  : 'border border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-500'
              }`}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-400">
        <p>
          Showing <span className="font-semibold text-slate-200">{filteredItems.length}</span> of{' '}
          <span className="font-semibold text-slate-200">{items.length}</span> self-hosted tools
        </p>
        {(query.length > 0 || selectedCategory !== 'all') && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('all');
            }}
            className="text-emerald-400 hover:text-emerald-300 underline underline-offset-2"
          >
            Clear filters
          </button>
        )}
      </div>

      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-10 text-center">
          <p className="text-base font-semibold text-slate-200">
            No matching self-hosted tools found
          </p>
          <p className="mt-1 text-sm text-slate-400">
            Try clearing your search query or switching to another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('all');
            }}
            className="mt-4 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition"
          >
            Reset Directory Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <ToolCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}
