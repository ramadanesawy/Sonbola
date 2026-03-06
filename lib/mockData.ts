import { ChatSession, Message } from "./types";
import { generateId } from "./utils";

const generateMessages = (count: number, topic: string): Message[] => {
  const messages: Message[] = [];
  const now = new Date();

  const userMessages = [
    `My ${topic} plant has yellow leaves. What should I do?`,
    `Can you help me identify this ${topic}?`,
    `I'm seeing black spots on my ${topic} leaves.`,
    `How often should I water my ${topic}?`,
    `My ${topic} isn't growing well. Any tips?`,
  ];

  const assistantResponses = [
    `**Yellow leaves** on your ${topic} could indicate several issues:\n\n• **Overwatering** - Check if the soil is too wet\n• **Nutrient deficiency** - Consider a balanced fertilizer\n• **Light issues** - Ensure proper lighting conditions\n\nI'd recommend checking the soil moisture first!`,

    `Based on your description, this looks like a **${topic}**! 🌱\n\n**Care tips:**\n- Bright indirect light\n- Water when top 2 inches of soil are dry\n- Well-draining potting mix\n\nWould you like more specific care instructions?`,

    `**Fungal disease alert!** 🍂\n\nThe black spots on your ${topic} might be **black spot fungus**.\n\n**Treatment:**\n1. Remove affected leaves\n2. Improve air circulation\n3. Apply fungicide\n4. Water at soil level, not on leaves`,

    `**Watering Guide for ${topic}:** 💧\n\n• Check soil moisture before watering\n• Water thoroughly until it drains\n• Empty saucer after 30 minutes\n• Reduce watering in winter\n\nRemember: It's better to underwater than overwater!`,

    `**Growth optimization for ${topic}:** 📈\n\n1. **Light**: 6+ hours of indirect sun\n2. **Soil**: Well-draining mix with organic matter\n3. **Fertilizer**: Monthly during growing season\n4. **Humidity**: Mist leaves regularly\n5. **Temperature**: 65-80°F (18-27°C)`,
  ];

  for (let i = 0; i < count; i++) {
    const userMsg: Message = {
      id: generateId(),
      role: "user",
      content: userMessages[i % userMessages.length],
      timestamp: new Date(now.getTime() - (count - i) * 3600000),
    };
    messages.push(userMsg);

    const assistantMsg: Message = {
      id: generateId(),
      role: "assistant",
      content: assistantResponses[i % assistantResponses.length],
      timestamp: new Date(now.getTime() - (count - i) * 3600000 + 1800000),
    };
    messages.push(assistantMsg);
  }

  return messages;
};

export const mockChatSessions: ChatSession[] = [
  {
    id: generateId(),
    title: "Yellow leaves on my tomato plant",
    createdAt: new Date(Date.now() - 2 * 24 * 3600000),
    updatedAt: new Date(Date.now() - 2 * 24 * 3600000 + 3600000),
    messages: generateMessages(3, "tomato"),
    preview: "Yellow leaves on tomato plants...",
  },
  {
    id: generateId(),
    title: "Identify this succulent",
    createdAt: new Date(Date.now() - 3 * 24 * 3600000),
    updatedAt: new Date(Date.now() - 3 * 24 * 3600000 + 7200000),
    messages: generateMessages(4, "succulent"),
    preview: "Based on your description, this looks like...",
  },
  {
    id: generateId(),
    title: "Black spots on rose bush",
    createdAt: new Date(Date.now() - 4 * 24 * 3600000),
    updatedAt: new Date(Date.now() - 4 * 24 * 3600000 + 5400000),
    messages: generateMessages(2, "rose"),
    preview: "Fungal disease alert! The black spots...",
  },
  {
    id: generateId(),
    title: "Overwatering help",
    createdAt: new Date(Date.now() - 5 * 24 * 3600000),
    updatedAt: new Date(Date.now() - 5 * 24 * 3600000 + 1800000),
    messages: generateMessages(3, "pothos"),
    preview: "Signs of overwatering include yellow leaves...",
  },
  {
    id: generateId(),
    title: "Monstera care tips",
    createdAt: new Date(Date.now() - 6 * 24 * 3600000),
    updatedAt: new Date(Date.now() - 6 * 24 * 3600000 + 10800000),
    messages: generateMessages(4, "monstera"),
    preview: "Monstera deliciosa care guide: Bright indirect light...",
  },
  {
    id: generateId(),
    title: "Herb garden diseases",
    createdAt: new Date(Date.now() - 7 * 24 * 3600000),
    updatedAt: new Date(Date.now() - 7 * 24 * 3600000 + 3600000),
    messages: generateMessages(3, "basil"),
    preview: "Common herb diseases and how to treat them...",
  },
];
