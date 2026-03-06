"use client";

import { createContext, useContext, ReactNode } from "react";
import { useChat } from "@/hooks/useChat";

interface ChatContextType {
  messages: ReturnType<typeof useChat>["messages"];
  isLoading: ReturnType<typeof useChat>["isLoading"];
  sendMessage: ReturnType<typeof useChat>["sendMessage"];
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function ChatProvider({ children }: { children: ReactNode }) {
  const chat = useChat();

  return <ChatContext.Provider value={chat}>{children}</ChatContext.Provider>;
}

export function useChatContext() {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error("useChatContext must be used within a ChatProvider");
  }
  return context;
}
