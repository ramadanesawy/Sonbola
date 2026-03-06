"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import ChatWindow from "@/components/chat/ChatWindow";
import ChatInput from "@/components/chat/ChatInput";
import { ChatProvider } from "@/context/ChatContext";
import { useSidebar } from "@/hooks/useSidebar";
import { mockChatSessions } from "@/lib/mockData";
import { ChatSession } from "@/lib/types";

export default function ChatSessionPage() {
  const { id } = useParams();
  const { isOpen, toggle, close } = useSidebar();
  const [session, setSession] = useState<ChatSession | null>(null);

  useEffect(() => {
    const found = mockChatSessions.find((s) => s.id === id);
    setSession(found || null);
  }, [id]);

  if (!session) {
    return <div>Loading...</div>;
  }

  return (
    <ChatProvider>
      <div className="flex w-full">
        <Sidebar isOpen={isOpen} onClose={close} />

        <div className="flex-1 flex flex-col w-full lg:w-[calc(100%-260px)]">
          <Header onMenuClick={toggle} />

          <main className="flex-1 overflow-hidden bg-white dark:bg-surface-700">
            <ChatWindow messages={session.messages} />
          </main>

          <ChatInput
            onSend={(message, image) => {
              console.log("Send:", message, image);
            }}
          />
        </div>
      </div>
    </ChatProvider>
  );
}
