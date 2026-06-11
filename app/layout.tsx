import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CampaignIQ - India's AI Crowdfunding Advisor",
  description: "AI-powered crowdfunding strategy for Indian creators and entrepreneurs."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var theme=window.localStorage.getItem('theme');if(theme==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(error){document.documentElement.classList.remove('dark');}})();`
          }}
        />
      </head>
      <body className="bg-appBg font-body text-slate-950 antialiased dark:bg-[#0f0f0f] dark:text-[#f0f0f0]">{children}</body>
    </html>
  );
}
