import Link from "next/link";
import Navbar from "@/components/Navbar";

function DashboardMockup() {
  return (
    <div className="mx-auto mt-24 max-w-5xl rounded-2xl bg-white p-4 shadow-soft dark:bg-[#1a1a1a]">
      <div className="relative overflow-hidden rounded-xl bg-[#45a9b9] px-10 py-12">
        <div className="mx-auto max-w-3xl rounded-2xl bg-cyan-200/45 shadow-2xl backdrop-blur">
          <div className="flex h-14 items-center gap-4 rounded-t-2xl bg-white/90 px-7 dark:bg-[#1a1a1a]/90">
            <span className="h-5 w-5 rounded-full border-4 border-cyan-500" />
            <span className="h-4 w-32 rounded-full bg-slate-300 dark:bg-[#2a2a2a]" />
            <span className="ml-auto h-3 w-12 rounded-full bg-slate-200 dark:bg-[#2a2a2a]" />
            <span className="h-3 w-12 rounded-full bg-slate-200 dark:bg-[#2a2a2a]" />
            <span className="h-3 w-8 rounded-full bg-slate-200 dark:bg-[#2a2a2a]" />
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

const TICKER_TEXT =
  "🇮🇳 India's crowdfunding market growing at 30% YoY  ·  💡 Healthcare campaigns have highest success rate on Ketto  ·  📱 67% of Indian donors use UPI for contributions  ·  🕗 Campaigns launched Tuesday–Thursday raise 23% more  ·  🎯 Campaigns with video raise 2x more than those without  ·  💰 Average successful Indian campaign raises ₹3.2 lakh";

function TickerBar() {
  return (
    <>
      <style>{`
        @keyframes ticker-scroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .ticker-track {
          display: flex;
          white-space: nowrap;
          animation: ticker-scroll 40s linear infinite;
        }
        .ticker-track:hover {
          animation-play-state: paused;
        }
      `}</style>
      <div className="overflow-hidden bg-[#0b3d4a] py-2.5 text-white">
        <div className="ticker-track">
          <span className="px-12 text-sm font-medium tracking-wide">{TICKER_TEXT}</span>
          <span className="px-12 text-sm font-medium tracking-wide" aria-hidden="true">{TICKER_TEXT}</span>
        </div>
      </div>
    </>
  );
}

const FEATURES = [
  {
    icon: "🤖",
    title: "AI Campaign Advisor",
    description:
      "Ask anything about your crowdfunding campaign in natural language. Get instant, context-aware advice powered by LLaMA 4.",
  },
  {
    icon: "🔍",
    title: "SQL-Powered Analysis",
    description:
      "Every insight comes with the underlying data query — full transparency into how the AI reached its conclusion.",
  },
  {
    icon: "📊",
    title: "Category Benchmarks",
    description:
      "See how similar campaigns performed across Healthcare, Education, and Livelihood categories on Indian platforms.",
  },
];

function FeatureHighlights() {
  return (
    <section className="section-wrap pb-24 pt-4">
      <div className="grid gap-6 md:grid-cols-3">
        {FEATURES.map((feature) => (
          <div
            key={feature.title}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-soft transition hover:-translate-y-1 dark:border-[#2a2a2a] dark:bg-[#1a1a1a]"
          >
            <div className="mb-4 text-4xl">{feature.icon}</div>
            <h3 className="mb-3 font-heading text-xl font-extrabold text-slate-900 dark:text-[#f0f0f0]">
              {feature.title}
            </h3>
            <p className="flex-1 text-base leading-7 text-slate-600 dark:text-[#a0a0a0]">
              {feature.description}
            </p>
            <Link
              href="/chat"
              className="mt-6 inline-flex w-fit items-center gap-1 text-sm font-semibold text-primary transition hover:underline"
            >
              Try it →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

function FloatingChatButton() {
  return (
    <div className="group fixed bottom-6 right-6 z-50">
      <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-40" />
      <Link
        href="/chat"
        aria-label="Chat with AI Advisor"
        className="relative grid h-16 w-16 place-items-center rounded-full bg-primary text-white shadow-lg transition hover:scale-105 hover:bg-blue-700"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-7 w-7"
        >
          <path
            fillRule="evenodd"
            d="M4.804 21.644A6.707 6.707 0 006 21.75a6.721 6.721 0 003.583-1.029c.774.182 1.584.279 2.417.279 5.322 0 9.75-3.97 9.75-9 0-5.03-4.428-9-9.75-9s-9.75 3.97-9.75 9c0 2.409 1.025 4.587 2.674 6.192.232.226.277.428.254.543a3.73 3.73 0 01-.814 1.686.75.75 0 00.44 1.223 6.77 6.77 0 001.196-.046zM12 9.75a.75.75 0 000 1.5h.008a.75.75 0 000-1.5H12zm-3.75.75a.75.75 0 01.75-.75H9a.75.75 0 010 1.5H9a.75.75 0 01-.75-.75zm7.5 0a.75.75 0 01.75-.75h.008a.75.75 0 010 1.5H16.5a.75.75 0 01-.75-.75z"
            clipRule="evenodd"
          />
        </svg>
      </Link>
      <span className="pointer-events-none absolute bottom-full right-0 mb-3 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 dark:bg-[#f0f0f0] dark:text-slate-900">
        Chat with AI Advisor
      </span>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="page-shell">
      <Navbar />
      <TickerBar />
      <section className="section-wrap pb-20 pt-28 text-center md:pb-24 md:pt-32">
        <div className="mx-auto mb-8 w-fit rounded-full bg-blue-100 px-6 py-2 font-heading text-xs font-extrabold uppercase tracking-[0.18em] text-primary dark:bg-blue-950/40 dark:text-blue-300">
          AI-Powered Insights
        </div>
        <h1 className="mx-auto max-w-4xl font-heading text-4xl font-extrabold leading-tight tracking-tight text-slate-950 dark:text-[#f0f0f0] md:text-6xl">
          Launch Your Campaign with AI Confidence
        </h1>
        <p className="mx-auto mt-7 max-w-3xl text-xl leading-9 text-slate-700 dark:text-[#a0a0a0]">
          Your AI-powered advisor for launching successful crowdfunding campaigns across India
        </p>
        <div className="mt-14 flex flex-col items-center justify-center gap-5 sm:flex-row">
          <Link href="/chat" className="rounded-xl bg-primary px-11 py-5 text-lg font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-blue-700">
            Start Planning
          </Link>
          <Link href="/how-it-works" className="rounded-xl border-2 border-secondary px-11 py-5 text-lg font-semibold text-secondary transition hover:-translate-y-0.5 hover:bg-emerald-50 dark:hover:bg-emerald-950/30">
            See How It Works
          </Link>
        </div>
        <DashboardMockup />
      </section>
      <FeatureHighlights />
      <FloatingChatButton />
    </main>
  );
}
