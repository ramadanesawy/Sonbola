"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Paperclip, Mic, MicOff, Send, X } from "lucide-react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import Tooltip from "@/components/ui/Tooltip";

interface ChatInputProps {
  onSend: (message: string, image?: File) => void;
}

export default function ChatInput({ onSend }: ChatInputProps) {
  const [message, setMessage] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any | null>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [message]);

  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "ar-SA";

      recognition.onresult = (event: any) => {
        let transcript = "";
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          transcript += event.results[i][0].transcript;
        }
        setMessage((prev: string) => prev + transcript);
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImage(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSend = () => {
    if (message.trim() || image) {
      onSend(message, image || undefined);
      setMessage("");
      removeImage();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const isDisabled = !message.trim() && !image;

  return (
    <div className="sticky bottom-0 w-full bg-white/80 dark:bg-surface-900/80 backdrop-blur border-t border-gray-200 dark:border-surface-700">
      <div className="max-w-3xl mx-auto px-4 py-4">
        <AnimatePresence>
          {imagePreview && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="relative inline-block mb-3"
            >
              <Image
                src={imagePreview}
                alt="Preview"
                width={80}
                height={80}
                unoptimized
                className="h-20 w-20 object-cover rounded-lg border-2 border-brand-500"
              />
              <button
                onClick={removeImage}
                className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                aria-label="إزالة الصورة"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-end gap-2 bg-gray-100 dark:bg-surface-800 rounded-2xl p-2">
          {/* File upload button */}
          <Tooltip content="رفع صورة النبات">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              className="text-gray-500"
            >
              <Paperclip className="w-5 h-5" />
            </Button>
          </Tooltip>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="صف مشكلة نباتك أو ارفع صورة..."
            rows={1}
            className="flex-1 bg-transparent outline-none resize-none max-h-32 py-2 px-3 text-gray-900 dark:text-white placeholder-gray-500"
            aria-label="إدخال الرسالة"
          />

          {/* Voice input button */}
          <Tooltip content={isRecording ? "إيقاف التسجيل" : "إدخال صوتي"}>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                if (isRecording) {
                  recognitionRef.current?.stop();
                } else {
                  recognitionRef.current?.start();
                  setMessage("");
                }
                setIsRecording((prev) => !prev);
              }}
              className={`text-gray-500 ${
                isRecording ? "text-red-500 animate-pulse" : ""
              }`}
            >
              {isRecording ? (
                <MicOff className="w-5 h-5" />
              ) : (
                <Mic className="w-5 h-5" />
              )}
            </Button>
          </Tooltip>

          {/* Send button */}
          <Tooltip content="إرسال الرسالة">
            <Button
              onClick={handleSend}
              disabled={isDisabled}
              size="sm"
              className={!isDisabled ? "bg-brand-500 hover:bg-brand-600" : ""}
            >
              <Send className="w-5 h-5" />
            </Button>
          </Tooltip>
        </div>

        <p className="text-xs text-center text-gray-500 italic mt-2">
          سنبلة قد يرتكب أخطاء. استشر دائماً خبيراً محلياً للمشاكل الخطيرة في
          صحة النباتات.
        </p>
      </div>
    </div>
  );
}
