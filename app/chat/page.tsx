import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import ChatWindow from "@/components/ChatWindow";

export default function ChatPage() {
  return (
    <main className="h-screen overflow-hidden bg-white">
      <Navbar />
      <Suspense fallback={<div className="p-10 text-slate-500">Loading CampaignIQ...</div>}>
        <ChatWindow />
      </Suspense>
    </main>
  );
}
