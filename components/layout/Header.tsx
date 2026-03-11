"use client";

import { Menu } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Button from "@/components/ui/Button";

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-4 py-3 bg-white dark:bg-surface-800 border-b border-gray-200 dark:border-surface-700">
      <Button
        variant="ghost"
        size="sm"
        onClick={onMenuClick}
        aria-label="فتح القائمة"
      >
        <Menu className="w-5 h-5" />
      </Button>

      <div className="text-lg font-bold text-brand-500">سنبلة</div>

      <ThemeToggle />
    </header>
  );
}
