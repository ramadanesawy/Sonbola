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

// plant/disease types used by the sidebar panel and pages
export interface PlantDisease {
  name: string;
  type: "فطري" | "فيروسي" | "بكتيري";
  affectsLeaf: boolean;
  affectsFruit: boolean;
  severity: "خفيف" | "متوسط" | "شديد";
  symptoms: string[];
  causes: string;
  treatment: string;
  prevention: string;
}

export interface Plant {
  id: string;
  name: string;
  nameEn: string;
  emoji: string;
  category: string;
  image: string;
  leafImage: string;
  description: string;
  season: string;
  region: string;
  diseases: PlantDisease[];
}
