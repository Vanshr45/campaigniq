import Link from "next/link";
import Navbar from "@/components/Navbar";

function DashboardMockup() {
  return (
    <div className="mx-auto mt-24 max-w-5xl rounded-2xl bg-white p-4 shadow-soft">
      <div className="relative overflow-hidden rounded-xl bg-[#45a9b9] px-10 py-12">
        <div className="mx-auto max-w-3xl rounded-2xl bg-cyan-200/45 shadow-2xl backdrop-blur">
          <div className="flex h-14 items-center gap-4 rounded-t-2xl bg-white/90 px-7">
            <span className="h-5 w-5 rounded-full border-4 border-cyan-500" />
            <span className="h-4 w-32 rounded-full bg-slate-300" />
            <span className="ml-auto h-3 w-12 rounded-full bg-slate-200" />
            <span className="h-3 w-12 rounded-full bg-slate-200" />
            <span className="h-3 w-8 rounded-full bg-slate-200" />
          </div>
          <div className="grid gap-8 p-8 md:grid-cols-[1fr_1.2fr]">
            <div className="space-y-4">
              {[0, 1, 2, 3, 4, 5].map((item) => (
                <div key={item} className={`flex h-10 items-center rounded bg-slate-800/25 px-4 ${item === 0 ? "bg-slate-900/45" : ""}`}>
                  <span className="h-3 w-3 rounded-full border-2 border-white/50" />
                  <span className="ml-4 h-2 w-24 rounded-full bg-white/35" />
                  <span className="ml-auto h-2 w-12 rounded-full bg-white/30" />
                </div>
              ))}
            </div>
            <div className="space-y-4">
              <div className="h-3 w-24 rounded-full bg-white/45" />
              <div className="relative h-52 border-b border-l border-white/30">
                {[0, 1, 2, 3, 4].map((line) => (
                  <div key={line} className="absolute left-0 right-0 h-px bg-white/20" style={{ top: `${line * 25}%` }} />
                ))}
                <div className="absolute bottom-0 left-5 flex h-44 items-end gap-3">
                  {[42, 18, 35, 36, 20, 24, 55, 68, 88, 105].map((height, index) => (
                    <span key={index} className="w-5 rounded-t bg-white/85" style={{ height }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="page-shell">
      <Navbar />
      <section className="section-wrap pb-20 pt-28 text-center md:pb-24 md:pt-32">
        <div className="mx-auto mb-8 w-fit rounded-full bg-blue-100 px-6 py-2 font-heading text-xs font-extrabold uppercase tracking-[0.18em] text-primary">
          AI-Powered Insights
        </div>
        <h1 className="mx-auto max-w-4xl font-heading text-4xl font-extrabold leading-tight tracking-tight text-slate-950 md:text-6xl">
          Launch Your Campaign with AI Confidence
        </h1>
        <p className="mx-auto mt-7 max-w-3xl text-xl leading-9 text-slate-700">
          Your AI-powered advisor for launching successful crowdfunding campaigns across India
        </p>
        <div className="mt-14 flex flex-col items-center justify-center gap-5 sm:flex-row">
          <Link href="/chat" className="rounded-xl bg-primary px-11 py-5 text-lg font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-700">
            Start Planning
          </Link>
          <Link href="/how-it-works" className="rounded-xl border-2 border-secondary px-11 py-5 text-lg font-semibold text-secondary transition hover:-translate-y-0.5 hover:bg-emerald-50">
            See How It Works
          </Link>
        </div>
        <DashboardMockup />
      </section>
    </main>
  );
}
