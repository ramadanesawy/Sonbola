"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Moon,
  Sun,
  Monitor,
  Type,
  MessageSquare,
  Download,
  Trash2,
  Info,
} from "lucide-react";
import Button from "@/components/ui/Button";
import { Settings } from "@/lib/types";

export default function SettingsPage() {
  const router = useRouter();
  const [settings, setSettings] = useState<Settings>({
    theme: "dark",
    fontSize: "medium",
    showTimestamps: true,
    autoScroll: true,
    playSound: false,
  });

  useEffect(() => {
    const saved = localStorage.getItem("plantai-settings");
    if (saved) {
      setSettings(JSON.parse(saved));
    }
  }, []);

  const updateSettings = (key: keyof Settings, value: any) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    localStorage.setItem("plantai-settings", JSON.stringify(newSettings));

    if (key === "theme") {
      if (value === "dark") {
        document.documentElement.classList.add("dark");
      } else if (value === "light") {
        document.documentElement.classList.remove("dark");
      } else {
        if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      }
    }
  };

  const clearHistory = () => {
    if (
      confirm(
        "هل أنت متأكد من أنك تريد مسح كل تاريخ المحادثات؟ هذا الإجراء لا يمكن التراجع عنه.",
      )
    ) {
      localStorage.removeItem("plantai-chats");
      alert("تم مسح تاريخ المحادثات");
    }
  };

  const exportHistory = () => {
    const chats = localStorage.getItem("plantai-chats");
    const data = chats || "[]";
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `plantai-chats-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
  };

  const Toggle = ({
    checked,
    onChange,
  }: {
    checked: boolean;
    onChange: () => void;
  }) => (
    <button
      onClick={onChange}
      className={`relative inline-flex h-7 w-14 items-center rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-500/50 ${
        checked ? "bg-brand-500 shadow-lg" : "bg-gray-300 dark:bg-surface-600"
      }`}
      aria-pressed={checked}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition-all duration-300 ${
          checked ? "translate-x-7" : "translate-x-1"
        }`}
      />
    </button>
  );

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => router.back()} className="mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <h1 className="text-3xl font-bold">الإعدادات</h1>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold">Appearance</h2>

            <div className="space-y-4 p-4 rounded-lg bg-gray-50 dark:bg-surface-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {settings.theme === "light" ? (
                    <Sun className="w-5 h-5" />
                  ) : settings.theme === "dark" ? (
                    <Moon className="w-5 h-5" />
                  ) : (
                    <Monitor className="w-5 h-5" />
                  )}
                  <span>المظهر</span>
                </div>
                <div className="flex gap-2">
                  {(["light", "dark", "system"] as const).map((theme) => (
                    <Button
                      key={theme}
                      size="sm"
                      variant={settings.theme === theme ? "primary" : "outline"}
                      onClick={() => updateSettings("theme", theme)}
                      className={settings.theme === theme ? "shadow-md" : ""}
                    >
                      {theme === "light"
                        ? "فاتح"
                        : theme === "dark"
                          ? "داكن"
                          : "النظام"}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Type className="w-5 h-5" />
                  <span>حجم الخط</span>
                </div>
                <div className="flex gap-2">
                  {(["small", "medium", "large"] as const).map((size) => (
                    <Button
                      key={size}
                      size="sm"
                      variant={
                        settings.fontSize === size ? "primary" : "outline"
                      }
                      onClick={() => updateSettings("fontSize", size)}
                      className={settings.fontSize === size ? "shadow-md" : ""}
                    >
                      {size === "small"
                        ? "صغير"
                        : size === "medium"
                          ? "متوسط"
                          : "كبير"}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold">سلوك المحادثة</h2>

            <div className="space-y-4 p-4 rounded-lg bg-gray-50 dark:bg-surface-800">
              <div className="flex items-center justify-between gap-4 px-3 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-surface-700 transition-colors">
                <div className="flex items-center gap-3 flex-1">
                  <MessageSquare className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">
                    عرض الطوابع الزمنية على الرسائل
                  </span>
                </div>
                <Toggle
                  checked={settings.showTimestamps}
                  onChange={() =>
                    updateSettings("showTimestamps", !settings.showTimestamps)
                  }
                />
              </div>

              <div className="flex items-center justify-between gap-4 px-3 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-surface-700 transition-colors">
                <div className="flex items-center gap-3 flex-1">
                  <MessageSquare className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">
                    التمرير التلقائي إلى الرسائل الجديدة
                  </span>
                </div>
                <Toggle
                  checked={settings.autoScroll}
                  onChange={() =>
                    updateSettings("autoScroll", !settings.autoScroll)
                  }
                />
              </div>

              <div className="flex items-center justify-between gap-4 px-3 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-surface-700 transition-colors">
                <div className="flex items-center gap-3 flex-1">
                  <MessageSquare className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">تشغيل صوت عند رسالة جديدة</span>
                </div>
                <Toggle
                  checked={settings.playSound}
                  onChange={() =>
                    updateSettings("playSound", !settings.playSound)
                  }
                />
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold">البيانات والخصوصية</h2>

            <div className="space-y-4 p-4 rounded-lg bg-gray-50 dark:bg-surface-800">
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={exportHistory}
              >
                <Download className="w-4 h-4 mr-2" />
                تصدير تاريخ المحادثات
              </Button>

              <Button
                variant="outline"
                className="w-full justify-start text-red-500 hover:text-red-600"
                onClick={clearHistory}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                مسح كل تاريخ المحادثات
              </Button>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold">حول</h2>

            <div className="p-4 rounded-lg bg-gray-50 dark:bg-surface-800">
              <div className="flex items-center gap-3 mb-2">
                <Info className="w-5 h-5" />
                <span className="font-medium">حصاد v1.0.0</span>
              </div>
              <Button
                variant="ghost"
                className="w-full justify-start"
                onClick={() => router.push("/about")}
              >
                تعرف على المزيد عن حصاد
              </Button>
            </div>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
