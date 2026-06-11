import Navbar from "@/components/Navbar";
import { MegaphoneIcon, TargetIcon, TrendingIcon } from "@/components/Icons";

const stats = [
  { icon: MegaphoneIcon, value: "₹2 Cr+", label: "Raised", color: "text-primary", border: "border-primary" },
  { icon: TrendingIcon, value: "92%", label: "Success Rate", color: "text-emerald-700", border: "border-emerald-700" },
  { icon: TargetIcon, value: "10K+", label: "Goals Planned", color: "text-primary", border: "border-primary" }
];

export default function AboutPage() {
  return (
    <main className="page-shell">
      <Navbar />
      <section className="section-wrap pb-24 pt-24 text-center md:pt-28">
        <h1 className="font-heading text-4xl font-extrabold tracking-tight text-slate-950 dark:text-[#f0f0f0] md:text-6xl">
          Built by students, for creators.
        </h1>
        <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-700 dark:text-[#a0a0a0]">
          Empowering Indian creators and entrepreneurs with data-driven insights and AI-powered campaign strategies.
        </p>

        <div className="mt-24 grid gap-7 md:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className={`rounded-xl border-t-4 ${stat.border} bg-white px-12 py-16 text-left shadow-sm dark:bg-[#1a1a1a]`}>
                <Icon className={`h-7 w-7 ${stat.color}`} />
                <div className="mt-12 font-heading text-3xl font-extrabold text-slate-950 dark:text-[#f0f0f0]">{stat.value}</div>
                <div className="mt-2 font-heading text-sm font-extrabold tracking-wide text-slate-900 dark:text-[#f0f0f0]">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-24 max-w-4xl rounded-xl bg-blue-100/60 px-10 py-14 shadow-sm dark:bg-[#1a1a1a]">
          <p className="text-lg leading-9 text-slate-700 dark:text-[#a0a0a0]">
            CampaignIQ began as an Indian college project at the intersection of economics and computer science. Our goal was simple: help Indian creators and entrepreneurs launch stronger crowdfunding campaigns with practical AI guidance, local market context, and platform-aware strategy.
          </p>
        </div>

        <h2 className="mt-28 font-heading text-4xl font-extrabold text-slate-950 dark:text-[#f0f0f0]">The Founders</h2>
        <div className="mx-auto mt-14 max-w-md">
          <div className="rounded-2xl bg-white p-10 shadow-sm dark:bg-[#1a1a1a]">
            <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-sidebar font-heading text-2xl font-extrabold text-white shadow-sm">
              VR
            </div>
            <h3 className="mt-6 font-heading text-xl font-extrabold text-slate-950 dark:text-[#f0f0f0]">Vansh Rana</h3>
            <p className="mt-2 text-slate-500 dark:text-[#a0a0a0]">Data Analyst · AI/ML Engineer · B.Tech CSE 2028</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="https://github.com/vanshr45"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
                  <path d="M12 2C6.48 2 2 6.59 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.09.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.51.47-3.16-.63-3.36-1.2-.11-.29-.6-1.2-1.03-1.44-.35-.19-.85-.66-.01-.67.79-.01 1.35.74 1.54 1.05.9 1.55 2.34 1.11 2.91.85.09-.67.35-1.11.64-1.37-2.22-.26-4.55-1.14-4.55-5.05 0-1.11.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.29 9.29 0 0 1 12 7.03c.85 0 1.71.12 2.51.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.92-2.34 4.79-4.57 5.05.36.32.68.93.68 1.89 0 1.37-.01 2.47-.01 2.8 0 .27.18.59.69.49A10.19 10.19 0 0 0 22 12.26C22 6.59 17.52 2 12 2Z" />
                </svg>
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/vansh-rana0429"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
                  <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.91 1.64-1.86 3.37-1.86 3.61 0 4.27 2.37 4.27 5.46v6.29ZM5.32 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.54V9H7.1v11.45ZM22.23 0H1.76C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.76 24h20.47c.97 0 1.77-.77 1.77-1.72V1.72C24 .77 23.2 0 22.23 0Z" />
                </svg>
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
