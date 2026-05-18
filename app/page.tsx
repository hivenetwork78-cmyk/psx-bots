import {
  agentGuardrails,
  kse30Constituents,
  kse30Source,
  researchWorkflow,
} from "../lib/kse30";

const scoreCards = [
  { label: "Universe", value: "30", helper: "KSE-30 symbols tracked" },
  { label: "Cadence", value: "Daily", helper: "Market, filing, and news refresh" },
  { label: "Output", value: "Briefs", helper: "Evidence-backed research notes" },
];

const dataSources = [
  "PSX announcements, notices, and financial results",
  "Company annual, half-year, and quarterly reports",
  "Daily price, volume, index, and sector data",
  "Macroeconomic indicators, rates, FX, energy, and commodity context",
  "Reputable business news with timestamped citations",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-6 py-10 sm:px-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-7">
            <div className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200">
              PSX research automation blueprint
            </div>
            <div className="space-y-5">
              <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                KSE-30 Research Agent for evidence-backed stock analysis
              </h1>
              <p className="max-w-3xl text-lg leading-8 text-slate-300">
                Build an agent that monitors the Pakistan Stock Exchange KSE-30 universe,
                gathers primary-source evidence, scores each stock with transparent research
                criteria, and produces analyst-ready briefs for human review.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {scoreCards.map((card) => (
                <div key={card.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-slate-950/30">
                  <p className="text-sm text-slate-400">{card.label}</p>
                  <p className="mt-2 text-3xl font-semibold text-white">{card.value}</p>
                  <p className="mt-1 text-sm text-slate-400">{card.helper}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-cyan-300/20 bg-slate-900/80 p-6 shadow-2xl shadow-cyan-950/30">
            <div className="rounded-2xl bg-slate-950/80 p-5">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Agent mission</p>
                  <h2 className="mt-2 text-2xl font-semibold">Research operating loop</h2>
                </div>
                <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">Human-in-the-loop</span>
              </div>
              <ol className="mt-6 space-y-4">
                {researchWorkflow.map((step, index) => (
                  <li key={step} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cyan-400 text-sm font-bold text-slate-950">
                      {index + 1}
                    </span>
                    <p className="text-sm leading-6 text-slate-300">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 lg:col-span-2">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Tracked universe</p>
                <h2 className="mt-2 text-3xl font-semibold">KSE-30 constituents</h2>
              </div>
              <p className="max-w-md text-sm text-slate-400">
                Based on PSX recomposition review dated {kse30Source.reviewDate}; changes effective {kse30Source.effectiveDate}.
              </p>
            </div>
            <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
              <div className="grid grid-cols-[0.75fr_1.6fr_1fr] bg-slate-900 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
                <span>Symbol</span>
                <span>Company</span>
                <span>Research lens</span>
              </div>
              <div className="max-h-[560px] divide-y divide-white/10 overflow-y-auto">
                {kse30Constituents.map((stock) => (
                  <div key={stock.symbol} className="grid grid-cols-[0.75fr_1.6fr_1fr] gap-3 px-4 py-3 text-sm text-slate-300">
                    <span className="font-semibold text-cyan-200">{stock.symbol}</span>
                    <span>{stock.company}</span>
                    <span className="text-slate-400">{stock.sector}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Inputs</p>
              <h2 className="mt-2 text-2xl font-semibold">Data the agent should gather</h2>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-300">
                {dataSources.map((source) => (
                  <li key={source} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300" />
                    {source}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-amber-300/20 bg-amber-300/10 p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-amber-200">Guardrails</p>
              <h2 className="mt-2 text-2xl font-semibold">Research safety rules</h2>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-amber-50/80">
                {agentGuardrails.map((rule) => (
                  <li key={rule} className="flex gap-3">
                    <span className="mt-1 text-amber-200">•</span>
                    {rule}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </section>

        <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-400/10 via-slate-900 to-slate-900 p-6 sm:p-8">
          <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Starter prompt</p>
          <h2 className="mt-2 text-3xl font-semibold">Agent instruction template</h2>
          <pre className="mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/80 p-5 text-sm leading-7 text-slate-200">
{`You are a PSX KSE-30 equity research assistant.
For each requested symbol, collect current PSX filings, financial statements,
price/volume context, sector news, and macro drivers. Produce a brief with:
1. Business snapshot and latest material disclosures
2. Valuation, profitability, growth, leverage, liquidity, and momentum checks
3. Bull case, bear case, catalysts, and key risks
4. Evidence links and timestamps for every factual claim
5. Data quality notes and questions for the human analyst
Never provide personalized investment advice or trade execution instructions.`}
          </pre>
          <p className="mt-5 text-sm text-slate-400">
            Source universe: <a className="text-cyan-200 underline decoration-cyan-200/40 underline-offset-4" href={kse30Source.url}>PSX KSE-30 recomposition notice</a>.
          </p>
        </section>
      </section>
    </main>
  );
}
