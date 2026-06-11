import Navbar from "@/components/Navbar";
import { MegaphoneIcon, TargetIcon, TrendingIcon } from "@/components/Icons";

const stats = [
  { icon: MegaphoneIcon, value: "₹2 Cr+", label: "Raised", color: "text-primary", border: "border-primary" },
  { icon: TrendingIcon, value: "92%", label: "Success Rate", color: "text-emerald-700", border: "border-emerald-700" },
  { icon: TargetIcon, value: "10K+", label: "Goals Planned", color: "text-primary", border: "border-primary" }
];

const founders = [
  { name: "Dhanush", role: "AI & Backend Developer" },
  { name: "Subhash", role: "UI & Frontend Developer" },
  { name: "V. Dhanush Reddy", role: "Team Member" }
];

export default function AboutPage() {
  return (
    <main className="page-shell">
      <Navbar />
      <section className="section-wrap pb-24 pt-24 text-center md:pt-28">
        <h1 className="font-heading text-4xl font-extrabold tracking-tight text-slate-950 md:text-6xl">
          Built by students, for creators.
        </h1>
        <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-700">
          Empowering Indian creators and entrepreneurs with data-driven insights and AI-powered campaign strategies.
        </p>

        <div className="mt-24 grid gap-7 md:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className={`rounded-xl border-t-4 ${stat.border} bg-white px-12 py-16 text-left shadow-sm`}>
                <Icon className={`h-7 w-7 ${stat.color}`} />
                <div className="mt-12 font-heading text-3xl font-extrabold text-slate-950">{stat.value}</div>
                <div className="mt-2 font-heading text-sm font-extrabold tracking-wide text-slate-900">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <div className="mx-auto mt-24 max-w-4xl rounded-xl bg-blue-100/60 px-10 py-14 shadow-sm">
          <p className="text-lg leading-9 text-slate-700">
            CampaignIQ began as an Indian college project at the intersection of economics and computer science. Our goal was simple: help Indian creators and entrepreneurs launch stronger crowdfunding campaigns with practical AI guidance, local market context, and platform-aware strategy.
          </p>
        </div>

        <h2 className="mt-28 font-heading text-4xl font-extrabold text-slate-950">The Founders</h2>
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {founders.map((founder) => (
            <div key={founder.name} className="rounded-2xl bg-white p-10 shadow-sm">
              <div className="mx-auto h-24 w-24 rounded-full bg-gradient-to-br from-blue-100 to-emerald-100" />
              <h3 className="mt-6 font-heading text-xl font-extrabold text-slate-950">{founder.name}</h3>
              <p className="mt-2 text-slate-500">{founder.role}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
