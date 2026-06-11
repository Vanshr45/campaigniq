import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import ChatWindow from "@/components/ChatWindow";

export default function ChatPage() {
  return (
    <main className="h-screen overflow-hidden bg-white dark:bg-[#0f0f0f]">
      <Navbar />
      <Suspense fallback={<div className="p-10 text-slate-500 dark:text-[#a0a0a0]">Loading CampaignIQ...</div>}>
        <ChatWindow />
      </Suspense>
    </main>
  );
}
