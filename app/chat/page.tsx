"use client";

import { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import ChatWindow from "@/components/chat/ChatWindow";
import ChatInput from "@/components/chat/ChatInput";
import WelcomeScreen from "@/components/chat/WelcomeScreen";
import { ChatProvider } from "@/context/ChatContext";
import { useSidebar } from "@/hooks/useSidebar";

export default function ChatPage() {
  const { isOpen, toggle, close } = useSidebar();
  const [messages, setMessages] = useState([]);

  return (
    <ChatProvider>
      <div className="flex w-full">
        <Sidebar isOpen={isOpen} onClose={close} />

        <div className="flex-1 flex flex-col w-full">
          <Header onMenuClick={toggle} />

          <main className="flex-1 overflow-y-auto hide-scrollbar bg-white dark:bg-surface-700">
            {messages.length === 0 ? (
              <WelcomeScreen />
            ) : (
              <ChatWindow messages={messages} />
            )}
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
