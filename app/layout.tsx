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
    <html lang="en">
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
