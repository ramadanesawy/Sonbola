"use client";

import { useState, useCallback } from "react";
import { Message } from "@/lib/types";
import { generateId } from "@/lib/utils";

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const generateMockResponse = (userMessage: string, image?: File) => {
    const lowerMessage = userMessage.toLowerCase();

    if (image) {
      return `🌿 **Plant Analysis Complete**

Based on the image you provided, I can identify this as a healthy **Monstera Deliciosa** (Swiss Cheese Plant).

**Care Instructions:**
- **Light:** Bright indirect light
- **Water:** Water when top 2 inches of soil are dry
- **Humidity:** Prefers high humidity (mist leaves regularly)
- **Fertilizer:** Monthly during growing season

The plant appears healthy with no visible diseases or pest issues. The characteristic fenestrations (holes) in the leaves are normal and indicate maturity.

Would you like more specific care tips for this plant?`;
    }

    if (lowerMessage.includes("yellow")) {
      return `**Yellow leaves** can indicate several issues:

• **Overwatering** - Check if soil is too wet and let it dry out
• **Nutrient deficiency** - Especially nitrogen. Consider a balanced fertilizer
• **Light issues** - Too much direct sun can scorch leaves
• **Natural aging** - Older leaves naturally yellow and drop

**Quick action plan:**
1. Check soil moisture
2. Ensure proper drainage
3. Adjust watering schedule
4. Consider a soil test

What color are the yellow leaves? Pale yellow or bright yellow?`;
    }

    if (lowerMessage.includes("spot") || lowerMessage.includes("spot")) {
      return `**Fungal or bacterial spots detected!** 🍂

**Common causes:**
• **Black spot fungus** - Dark spots with fringed margins
• **Leaf spot disease** - Brown spots with yellow halos
• **Bacterial leaf spot** - Water-soaked lesions

**Treatment steps:**
1. ✂️ Remove affected leaves immediately
2. 💧 Water at soil level, not on leaves
3. 🌬️ Improve air circulation
4. 🧪 Apply copper fungicide or neem oil
5. 🧹 Clean tools between plants

**Prevention:** Avoid overhead watering and space plants properly.`;
    }

    if (lowerMessage.includes("water")) {
      return `**Watering Guide** 💧

**General rules:**
• Check soil moisture before watering
• Water thoroughly until it drains
• Empty saucer after 30 minutes
• Reduce watering in winter

**Signs of overwatering:**
- Yellow, droopy leaves
- Mushy stems
- Mold on soil surface

**Signs of underwatering:**
- Wilting
- Crispy leaf edges
- Soil pulling away from pot

Most houseplants prefer to dry out slightly between waterings. What type of plant are you caring for?`;
    }

    return `**Plant Care Tip** 🌱

Based on your question, here are some general guidelines:

1. **Light** - Most houseplants need bright, indirect light
2. **Water** - Water when top inch of soil is dry
3. **Humidity** - Group plants together to increase humidity
4. **Soil** - Use well-draining potting mix
5. **Fertilizer** - Feed monthly during growing season

**Remember:** Every plant is unique! If you'd like more specific advice, please share:
- Plant type (if known)
- Photos of the issue
- Growing conditions (indoor/outdoor, light exposure)

I'm here to help with your plant care journey! 🌿`;
  };

  const sendMessage = useCallback(async (content: string, image?: File) => {
    const userMessage: Message = {
      id: generateId(),
      role: "user",
      content,
      timestamp: new Date(),
      imageUrl: image ? URL.createObjectURL(image) : undefined,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    const loadingId = generateId();
    const loadingMessage: Message = {
      id: loadingId,
      role: "assistant",
      content: "",
      timestamp: new Date(),
      isLoading: true,
    };

    setMessages((prev) => [...prev, loadingMessage]);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    const response: Message = {
      id: generateId(),
      role: "assistant",
      content: generateMockResponse(content, image),
      timestamp: new Date(),
    };

    setMessages((prev) =>
      prev.filter((m) => m.id !== loadingId).concat(response),
    );
    setIsLoading(false);
  }, []);

  return {
    messages,
    isLoading,
    sendMessage,
  };
}
