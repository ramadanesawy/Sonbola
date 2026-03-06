"use client";

import { User, Bot } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface AvatarProps {
  type?: "user" | "assistant";
  name?: string;
  size?: "sm" | "md" | "lg";
  src?: string;
  className?: string;
}

export default function Avatar({
  type = "user",
  name,
  size = "md",
  src,
  className,
}: AvatarProps) {
  const sizes = {
    sm: "w-8 h-8 text-sm",
    md: "w-10 h-10 text-base",
    lg: "w-12 h-12 text-lg",
  };

  if (src) {
    const dimensions = {
      sm: { width: 32, height: 32 },
      md: { width: 40, height: 40 },
      lg: { width: 48, height: 48 },
    };
    return (
      <Image
        src={src}
        alt={name || "Avatar"}
        width={dimensions[size].width}
        height={dimensions[size].height}
        unoptimized
        className={cn("rounded-full object-cover", sizes[size], className)}
      />
    );
  }

  if (type === "assistant") {
    return (
      <div
        className={cn(
          "rounded-full bg-brand-500/20 flex items-center justify-center",
          sizes[size],
          className,
        )}
      >
        <Bot className="w-1/2 h-1/2 text-brand-500" />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "rounded-full bg-gray-300 dark:bg-surface-600 flex items-center justify-center",
        sizes[size],
        className,
      )}
    >
      <User className="w-1/2 h-1/2 text-gray-600 dark:text-gray-400" />
    </div>
  );
}
