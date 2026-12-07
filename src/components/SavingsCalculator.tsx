'use client';

import Link from 'next/link';
import { useState } from 'react';
import { RAILWAY_AFFILIATE_URL } from '@/lib/monetization';

interface SaasOption {
  id: string;
  saasName: string;
  monthlyCost: number;
  alternativeId: string;
  alternativeName: string;
}

const SAAS_OPTIONS: SaasOption[] = [
  { id: 'zapier', saasName: 'Zapier', monthlyCost: 29, alternativeId: 'n8n', alternativeName: 'n8n' },
  { id: 'chatgpt', saasName: 'ChatGPT Plus', monthlyCost: 20, alternativeId: 'open-webui', alternativeName: 'Open WebUI' },
  { id: 'photos', saasName: 'Google One', monthlyCost: 10, alternativeId: 'immich', alternativeName: 'Immich' },
  { id: 'notion', saasName: 'Notion Plus', monthlyCost: 16, alternativeId: 'siyuan', alternativeName: 'SiYuan' },
  { id: 'vercel', saasName: 'Vercel Pro', monthlyCost: 20, alternativeId: 'coolify', alternativeName: 'Coolify' },
  { id: 'datadog', saasName: 'Datadog', monthlyCost: 35, alternativeId: 'signoz', alternativeName: 'SigNoz' },
];

const VPS_MONTHLY_COST = 5;

export function SavingsCalculator() {
  const [selectedIds, setSelectedIds] = useState<string[]>(['zapier', 'chatgpt', 'photos']);

  const toggleOption = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedOptions = SAAS_OPTIONS.filter((opt) => selectedIds.includes(opt.id));
  const saasMonthly = selectedOptions.reduce((sum, opt) => sum + opt.monthlyCost, 0);
  const netMonthlySavings = Math.max(0, saasMonthly - VPS_MONTHLY_COST);
  const annualSavings = netMonthlySavings * 12;

  return (
    <div className="rounded-2xl border border-slate-800/90 bg-slate-950/85 p-5 sm:p-6 shadow-2xl shadow-emerald-950/30 backdrop-blur">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
          SaaS Savings Calculator
        </span>
        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
          1 VPS = $5/mo
        </span>
      </div>

      <p className="mt-1.5 text-sm font-semibold text-white">
        Select subscriptions you want to replace:
      </p>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {SAAS_OPTIONS.map((option) => {
          const active = selectedIds.includes(option.id);
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => toggleOption(option.id)}
              aria-pressed={active}
              className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition ${
                active
                  ? 'border-emerald-500/50 bg-emerald-500/15 text-white'
                  : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <span className="font-medium truncate">{option.saasName}</span>
              <span className="ml-2 shrink-0 font-mono text-[11px] text-emerald-400">
                ${option.monthlyCost}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/80 p-4">
        <div className="flex items-baseline justify-between gap-2">
          <div>
            <p className="text-xs text-slate-400">
              ${saasMonthly}/mo SaaS → ${selectedOptions.length > 0 ? VPS_MONTHLY_COST : 0}/mo VPS
            </p>
            <p className="mt-0.5 text-2xl font-extrabold tracking-tight text-emerald-400">
              Save ${annualSavings.toLocaleString()}/yr
            </p>
          </div>
          {selectedOptions.length > 0 && (
            <span className="rounded-md bg-emerald-500/15 px-2 py-1 font-mono text-[11px] font-semibold text-emerald-300">
              {selectedOptions.length} replaced
            </span>
          )}
        </div>

        {selectedOptions.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {selectedOptions.map((opt) => (
              <Link
                key={opt.id}
                href={`/tools/${opt.alternativeId}/`}
                className="rounded-md border border-slate-700 bg-slate-950 px-2 py-0.5 text-[11px] font-medium text-slate-200 transition hover:border-emerald-500/50 hover:text-emerald-300"
              >
                {opt.alternativeName} →
              </Link>
            ))}
          </div>
        )}
      </div>

      <a
        href={RAILWAY_AFFILIATE_URL}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
      >
        <span>Deploy Your Stack on Railway ($20 Free Credit)</span>
        <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}
