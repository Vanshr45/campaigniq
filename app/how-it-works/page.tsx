import Link from "next/link";
import Navbar from "@/components/Navbar";
import { BarChartIcon, DocumentIcon, LightbulbIcon, RocketIcon } from "@/components/Icons";

const steps = [
  {
    icon: LightbulbIcon,
    title: "Describe Your Idea",
    description: "Tell us about your product vision, goals, and which Indian platform like Ketto or Milaap you are targeting.",
    bg: "bg-blue-50",
    color: "text-primary"
  },
  {
    icon: BarChartIcon,
    title: "AI Analyzes Your Market",
    description: "We evaluate audience fit, pricing, and campaign patterns using Indian crowdfunding context and platform dynamics.",
    bg: "bg-emerald-100",
    color: "text-emerald-700"
  },
  {
    icon: DocumentIcon,
    title: "Get a Campaign Blueprint",
    description: "Receive a personalized roadmap for launch messaging, funding goals, and execution on platforms like Ketto and Milaap.",
    bg: "bg-blue-100",
    color: "text-cyan-700"
  },
  {
    icon: RocketIcon,
    title: "Launch with Confidence",
    description: "Execute your campaign with AI-backed insights tailored to Indian backer behavior, UPI flows, and local trust signals.",
    bg: "bg-indigo-100",
    color: "text-primary"
  }
];

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen bg-[#f7f8ff]">
      <Navbar />
      <section className="section-wrap pb-24 pt-24 text-center md:pt-28">
        <h1 className="font-heading text-4xl font-extrabold tracking-tight text-slate-950 md:text-6xl">
          Your AI Campaign Coach, Step by Step
        </h1>
        <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-600">
          We&apos;ve simplified the complex world of crowdfunding into four clear, actionable steps powered by advanced artificial intelligence.
        </p>

        <div className="relative mt-28 grid gap-12 md:grid-cols-4 md:gap-8">
          <div className="absolute left-10 right-10 top-[54px] hidden border-t-2 border-dotted border-slate-300 md:block" />
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="relative z-10 flex flex-col items-center">
                <div className={`grid h-28 w-28 place-items-center rounded-full border-4 border-white ${step.bg} shadow-sm`}>
                  <Icon className={`h-9 w-9 ${step.color}`} />
                </div>
                <h2 className="mt-10 max-w-xs font-heading text-2xl font-extrabold leading-tight text-slate-950">
                  {step.title}
                </h2>
                <p className="mt-5 max-w-[15rem] text-lg leading-8 text-slate-600">{step.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-28 max-w-4xl rounded-[1.75rem] bg-primary px-6 py-16 text-white shadow-soft md:px-16">
          <h2 className="font-heading text-3xl font-extrabold md:text-4xl">See it in action</h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-blue-100">
            Ready to turn your vision into a high-growth reality? Start your first analysis today.
          </p>
          <Link href="/chat" className="mt-12 inline-flex min-w-72 items-center justify-center rounded-xl border-2 border-blue-100 bg-white px-10 py-4 font-heading text-lg font-bold text-primary transition hover:-translate-y-0.5 hover:bg-blue-50">
            Try CampaignIQ
          </Link>
        </div>
      </section>
    </main>
  );
}
