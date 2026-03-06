import { LucideIcon } from "lucide-react";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  imageUrl?: string;
  isLoading?: boolean;
}

export interface ChatSession {
  id: string;
  title: string;
  createdAt: Date;
  updatedAt: Date;
  messages: Message[];
  preview: string;
}

export interface SidebarItem {
  id: string;
  label: string;
  icon: LucideIcon;
  href: string;
}

export interface Settings {
  theme: "light" | "dark" | "system";
  fontSize: "small" | "medium" | "large";
  showTimestamps: boolean;
  autoScroll: boolean;
  playSound: boolean;
}
