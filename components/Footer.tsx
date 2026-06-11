export default function Footer() {
  return (
    <footer className="bg-sidebar px-6 py-6 text-sm text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
        <div className="font-heading font-bold text-white">CampaignIQ</div>
        <p>© 2024 CampaignIQ. All rights reserved.</p>
        <div className="flex gap-8 text-slate-400">
          <a href="#" className="transition hover:text-white">Terms</a>
          <a href="#" className="transition hover:text-white">Privacy</a>
          <a href="#" className="transition hover:text-white">Support</a>
        </div>
      </div>
    </footer>
  );
}
