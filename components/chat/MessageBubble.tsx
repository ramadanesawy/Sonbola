"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { motion } from "framer-motion";
import { Copy, ThumbsUp, ThumbsDown, RotateCcw, Check } from "lucide-react";
import Image from "next/image";
import { Message } from "@/lib/types";
import { formatTimestamp } from "@/lib/utils";
import Avatar from "@/components/ui/Avatar";
import Tooltip from "@/components/ui/Tooltip";
import Button from "@/components/ui/Button";

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<"like" | "dislike" | null>(null);
  const isUser = message.role === "user";

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFeedback = (type: "like" | "dislike") => {
    setFeedback(feedback === type ? null : type);
  };

  const LoadingDots = () => (
    <div className="flex gap-1 px-2">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-2 h-2 bg-brand-500 rounded-full"
          animate={{ y: [0, -5, 0] }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            delay: i * 0.2,
          }}
        />
      ))}
    </div>
  );

  return (
    <div className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""}`}>
      {/* Avatar */}
      <Avatar type={isUser ? "user" : "assistant"} size="sm" />

      {/* Message content */}
      <div className={`flex-1 max-w-[80%] ${isUser ? "items-end" : ""}`}>
        <div
          className={`inline-block p-4 rounded-2xl ${
            isUser
              ? "bg-brand-100 dark:bg-brand-500/15 rounded-tr-sm"
              : "bg-gray-100 dark:bg-surface-600 rounded-tl-sm"
          }`}
        >
          {/* Image attachment */}
          {message.imageUrl && (
            <div className="mb-3">
              <Image
                src={message.imageUrl}
                alt="Attached plant"
                width={300}
                height={200}
                unoptimized
                className="max-w-full max-h-48 rounded-lg object-cover"
              />
            </div>
          )}

          {/* Message text or loading indicator */}
          {message.isLoading ? (
            <LoadingDots />
          ) : (
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <ReactMarkdown>{message.content}</ReactMarkdown>
            </div>
          )}
        </div>

        {/* Timestamp */}
        {message.timestamp && (
          <div
            className={`text-xs text-gray-500 mt-1 ${isUser ? "text-right" : ""}`}
          >
            {formatTimestamp(message.timestamp)}
          </div>
        )}

        {/* Action bar for AI messages */}
        {!isUser && !message.isLoading && (
          <div className="flex items-center gap-1 mt-2">
            <Tooltip content={copied ? "Copied!" : "Copy"}>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopy}
                className="text-gray-500"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </Button>
            </Tooltip>

            <Tooltip content="Like">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleFeedback("like")}
                className={`text-gray-500 ${
                  feedback === "like" ? "text-green-500" : ""
                }`}
              >
                <ThumbsUp className="w-4 h-4" />
              </Button>
            </Tooltip>

            <Tooltip content="Dislike">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleFeedback("dislike")}
                className={`text-gray-500 ${
                  feedback === "dislike" ? "text-red-500" : ""
                }`}
              >
                <ThumbsDown className="w-4 h-4" />
              </Button>
            </Tooltip>

            <Tooltip content="Regenerate">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {}}
                className="text-gray-500"
              >
                <RotateCcw className="w-4 h-4" />
              </Button>
            </Tooltip>
          </div>
        )}
      </div>
    </div>
  );
}
