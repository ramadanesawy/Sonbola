"use client";

import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

const suggestions = [
  { icon: "🌿", text: "تعرف على هذا النبات من صورة" },
  { icon: "🍂", text: "أوراق نباتي تتحول إلى اللون الأصفر" },
  { icon: "🐛", text: "أرى بقع بيضاء على أوراقي" },
  { icon: "💧", text: "كم مرة يجب أن أسقي مونستيرا؟" },
];

interface WelcomeScreenProps {
  onSuggestionClick?: (suggestion: string) => void;
}

export default function WelcomeScreen({
  onSuggestionClick,
}: WelcomeScreenProps) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="h-full flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl text-center"
      >
        <motion.div
          animate={{
            rotate: [0, 10, -10, 10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatDelay: 3,
          }}
          className="mb-6"
        >
          <Leaf className="w-20 h-20 text-brand-500 mx-auto" />
        </motion.div>

        <h1 className="text-4xl font-bold mb-4">مرحباً بك في سنبلة</h1>

        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
          ارفع صورة نباتك أو وصف أعراضه. سأساعدك في تحديد الأمراض والنقص وتوصيات
          العناية.
        </p>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          {suggestions.map((suggestion, index) => (
            <motion.button
              key={index}
              variants={item}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSuggestionClick?.(suggestion.text)}
              className="p-4 text-left rounded-xl border border-gray-200 dark:border-surface-600 hover:bg-brand-500/10 transition-colors"
            >
              <span className="text-2xl mr-3">{suggestion.icon}</span>
              <span className="text-gray-700 dark:text-gray-300">
                {suggestion.text}
              </span>
            </motion.button>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
