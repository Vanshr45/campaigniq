import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const metrics = [
  { label: "Total Campaigns Analysed", value: "1,284" },
  { label: "Avg Funding Success Rate", value: "73%" },
  { label: "Avg Backer Count", value: "892" },
  { label: "Top Category", value: "Healthcare" }
];

const campaigns = [
  {
    name: "Clean Water for Rural Bihar",
    category: "Healthcare",
    categoryClass: "bg-emerald-100 text-emerald-700",
    progress: 84,
    progressClass: "bg-emerald-500",
    goal: "₹5,00,000",
    raised: "₹4,20,000",
    backers: "1,203 backers",
    daysLeft: "8 days left"
  },
  {
    name: "Solar Panels for Government Schools",
    category: "Education",
    categoryClass: "bg-blue-100 text-primary",
    progress: 61,
    progressClass: "bg-primary",
    goal: "₹8,00,000",
    raised: "₹4,88,000",
    backers: "743 backers",
    daysLeft: "21 days left"
  },
  {
    name: "Handloom Weavers Collective — Varanasi",
    category: "Livelihood",
    categoryClass: "bg-amber-100 text-amber-700",
    progress: 38,
    progressClass: "bg-amber-500",
    goal: "₹3,50,000",
    raised: "₹1,33,000",
    backers: "289 backers",
    daysLeft: "45 days left"
  }
];

const categories = [
  { label: "Healthcare", value: 34, color: "#10B981" },
  { label: "Education", value: 28, color: "#0F52FF" },
  { label: "Livelihood", value: 18, color: "#F59E0B" },
  { label: "Environment", value: 12, color: "#06B6D4" },
  { label: "Arts & Culture", value: 8, color: "#8B5CF6" }
];

const insights = [
  { label: "Best performing platform", value: "Ketto" },
  { label: "Peak donation time", value: "8PM – 11PM IST" },
  { label: "Most used payment method", value: "UPI (67%)" }
];

export default function DashboardPage() {
  return (
    <main className="page-shell">
      <Navbar />
      <section className="section-wrap pb-24 pt-20 md:pt-24">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.18)]" />
              Live
            </div>
            <h1 className="font-heading text-4xl font-extrabold tracking-tight text-slate-950 dark:text-[#f0f0f0] md:text-6xl">
              Campaign Analytics
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-9 text-slate-700 dark:text-[#a0a0a0]">
              AI-powered insights for Indian crowdfunding
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm dark:border-[#2a2a2a] dark:bg-[#1a1a1a]">
              <div className="text-sm font-bold uppercase tracking-[0.14em] text-slate-500 dark:text-[#a0a0a0]">{metric.label}</div>
              <div className="mt-5 font-heading text-4xl font-extrabold text-slate-950 dark:text-[#f0f0f0]">{metric.value}</div>
            </div>
          ))}
        </div>

        <section className="mt-16">
          <div className="mb-7 flex items-center justify-between gap-4">
            <div>
              <h2 className="font-heading text-3xl font-extrabold text-slate-950 dark:text-[#f0f0f0]">Funding Progress</h2>
              <p className="mt-2 text-slate-600 dark:text-[#a0a0a0]">Live-style mock campaign benchmarks across Indian categories.</p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {campaigns.map((campaign) => (
              <article key={campaign.name} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm dark:border-[#2a2a2a] dark:bg-[#1a1a1a]">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-heading text-xl font-extrabold leading-7 text-slate-950 dark:text-[#f0f0f0]">{campaign.name}</h3>
                  <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${campaign.categoryClass}`}>
                    {campaign.category}
                  </span>
                </div>
                <div className="mt-8">
                  <div className="mb-3 flex justify-between text-sm font-bold text-slate-600 dark:text-[#a0a0a0]">
                    <span>{campaign.progress}% funded</span>
                    <span>{campaign.raised}</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-[#2a2a2a]">
                    <div
                      className={`h-full rounded-full ${campaign.progressClass}`}
                      style={{ width: `${campaign.progress}%` }}
                    />
                  </div>
                </div>
                <dl className="mt-7 grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="font-semibold text-slate-500 dark:text-[#a0a0a0]">Goal</dt>
                    <dd className="mt-1 font-heading text-lg font-extrabold text-slate-950 dark:text-[#f0f0f0]">{campaign.goal}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-500 dark:text-[#a0a0a0]">Raised</dt>
                    <dd className="mt-1 font-heading text-lg font-extrabold text-slate-950 dark:text-[#f0f0f0]">{campaign.raised}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-500 dark:text-[#a0a0a0]">Backers</dt>
                    <dd className="mt-1 font-bold text-slate-800 dark:text-[#f0f0f0]">{campaign.backers}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-500 dark:text-[#a0a0a0]">Time left</dt>
                    <dd className="mt-1 font-bold text-slate-800 dark:text-[#f0f0f0]">{campaign.daysLeft}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-16 grid gap-7 lg:grid-cols-[1.35fr_1fr]">
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm dark:border-[#2a2a2a] dark:bg-[#1a1a1a] md:p-9">
            <h2 className="font-heading text-3xl font-extrabold text-slate-950 dark:text-[#f0f0f0]">Category Breakdown</h2>
            <p className="mt-2 text-slate-600 dark:text-[#a0a0a0]">Share of analysed campaigns by primary funding category.</p>
            <svg viewBox="0 0 760 330" role="img" aria-label="Category breakdown horizontal bar chart" className="mt-8 h-auto w-full">
              {categories.map((category, index) => {
                const y = 24 + index * 60;
                const width = category.value * 14;

                return (
                  <g key={category.label}>
                    <text x="0" y={y + 20} className="fill-slate-700 text-[16px] font-semibold dark:fill-[#a0a0a0]">
                      {category.label}
                    </text>
                    <rect x="190" y={y} width="500" height="28" rx="14" className="fill-slate-200 dark:fill-[#2a2a2a]" />
                    <rect x="190" y={y} width={width} height="28" rx="14" fill={category.color} />
                    <text x="720" y={y + 20} textAnchor="end" className="fill-slate-900 text-[16px] font-bold dark:fill-[#f0f0f0]">
                      {category.value}%
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="rounded-2xl bg-sidebar p-7 text-white shadow-soft md:p-9">
            <h2 className="font-heading text-3xl font-extrabold">Platform Insights</h2>
            <div className="mt-8 space-y-5">
              {insights.map((insight) => (
                <div key={insight.label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="text-sm font-bold uppercase tracking-[0.14em] text-slate-400">{insight.label}</div>
                  <div className="mt-3 font-heading text-2xl font-extrabold text-white">{insight.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="mt-16 text-center">
          <Link
            href="/chat"
            className="inline-flex items-center justify-center rounded-xl bg-primary px-10 py-5 font-heading text-lg font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-700"
          >
            Analyse Your Campaign →
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
