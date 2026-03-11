"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  MessageSquare,
  Settings,
  Info,
  ChevronUp,
  X,
  MoreHorizontal,
  Edit2,
  Trash2,
  Leaf,
} from "lucide-react";
import { mockChatSessions } from "@/lib/mockData";
import { formatDate } from "@/lib/utils";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Avatar from "@/components/ui/Avatar";
import Tooltip from "@/components/ui/Tooltip";
import Button from "@/components/ui/Button";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [activeChat, setActiveChat] = useState<string | null>(null);
  const [hoveredChat, setHoveredChat] = useState<string | null>(null);

  const handleNewChat = () => {
    router.push("/chat");
    onClose();
  };

  const handleChatClick = (chatId: string) => {
    setActiveChat(chatId);
    router.push(`/chat/${chatId}`);
    onClose();
  };

  const sidebarVariants = {
    open: { x: 0 },
    closed: { x: "100%" },
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <motion.aside
        variants={sidebarVariants}
        initial="closed"
        animate={isOpen ? "open" : "closed"}
        transition={{ type: "spring", damping: 20 }}
        className="fixed lg:fixed top-0 right-0 z-50 w-[260px] h-screen bg-gray-50 dark:bg-surface-800 border-l border-brand-500/10 flex flex-col"
      >
        <button
          onClick={onClose}
          className="lg:hidden absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-surface-700"
          aria-label="إغلاق الشريط الجانبي"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">🌿</span>
              </div>
              <span className="text-xl font-bold text-brand-500">حصاد</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              aria-label="إخفاء الشريط الجانبي"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          <Button
            onClick={handleNewChat}
            className="w-full justify-start gap-2"
            icon={<Plus className="w-4 h-4" />}
          >
            محادثة جديدة
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto px-2">
          <div className="text-xs font-medium text-gray-500 uppercase tracking-wider px-2 mb-2">
            Recent Chats
          </div>

          <div className="space-y-1">
            {mockChatSessions.map((chat) => (
              <div
                key={chat.id}
                className="relative group"
                onMouseEnter={() => setHoveredChat(chat.id)}
                onMouseLeave={() => setHoveredChat(null)}
              >
                <button
                  onClick={() => handleChatClick(chat.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                    activeChat === chat.id
                      ? "bg-brand-500/10 border-l-2 border-brand-500"
                      : "hover:bg-gray-200 dark:hover:bg-surface-700"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <MessageSquare className="w-4 h-4 mt-1 flex-shrink-0 text-gray-500" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">
                        {chat.title}
                      </div>
                      <div className="text-xs text-gray-500">
                        {formatDate(chat.updatedAt)}
                      </div>
                    </div>
                  </div>
                </button>

                {hoveredChat === chat.id && (
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1 bg-gray-50 dark:bg-surface-800 rounded-lg border border-gray-200 dark:border-surface-700 shadow-lg">
                    <Tooltip content="Rename">
                      <button className="p-1.5 hover:bg-gray-200 dark:hover:bg-surface-700 rounded-lg">
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                    </Tooltip>
                    <Tooltip content="Delete">
                      <button className="p-1.5 hover:bg-gray-200 dark:hover:bg-surface-700 rounded-lg text-red-500">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </Tooltip>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="p-4 border-t border-gray-200 dark:border-surface-700 space-y-1">
          <NavItem
            icon={Settings}
            label="الإعدادات"
            href="/settings"
            onClick={onClose}
          />
          <NavItem
            icon={Leaf}
            label="النباتات"
            href="/plants"
            onClick={onClose}
          />
          <NavItem icon={Info} label="حول" href="/about" onClick={onClose} />

          <div className="flex items-center justify-between px-3 py-2">
            <span className="text-sm">المظهر</span>
            <ThemeToggle />
          </div>

          {/* User Profile */}
          <div className="flex items-center gap-3 px-3 py-2 mt-2 rounded-lg hover:bg-gray-200 dark:hover:bg-surface-700 cursor-pointer">
            <Avatar name="Guest User" size="sm" />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">Guest User</div>
            </div>
            <ChevronUp className="w-4 h-4 text-gray-500" />
          </div>
        </div>
      </motion.aside>
    </>
  );
}

function NavItem({
  icon: Icon,
  label,
  href,
  onClick,
}: {
  icon: any;
  label: string;
  href: string;
  onClick: () => void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <button
      onClick={() => {
        router.push(href);
        onClick();
      }}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
        isActive
          ? "bg-brand-500/10 text-brand-500"
          : "hover:bg-gray-200 dark:hover:bg-surface-700"
      }`}
    >
      <Icon className="w-4 h-4" />
      <span className="text-sm">{label}</span>
    </button>
  );
}
