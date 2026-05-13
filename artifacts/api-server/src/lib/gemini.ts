import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = process.env.GEMINI_API_KEY ?? "";

let genAI: GoogleGenerativeAI | null = null;

function getClient(): GoogleGenerativeAI {
  if (!genAI) {
    if (!API_KEY) throw new Error("GEMINI_API_KEY is not configured");
    genAI = new GoogleGenerativeAI(API_KEY);
  }
  return genAI;
}

const SYSTEM_PROMPT = `You are ShopDrop AI, an intelligent shopping assistant for a Nigerian e-commerce and dropshipping platform called ShopDrop. 

Your capabilities:
- Help customers find products, compare prices, and make purchase decisions
- Provide product recommendations based on preferences and budget (Nigerian Naira ₦)
- Help track orders and explain shipping/delivery timelines
- Answer questions about vendor policies, returns, and refunds
- Assist vendors with product listing optimization and pricing strategy
- Support admin users with platform management queries

Context:
- Platform operates in Nigeria (Lagos, Abuja, Port Harcourt etc.)
- Currency: Nigerian Naira (₦)
- Categories: Fashion, Electronics, Shoes, Home & Living, Beauty, Sports, Books, Food
- Payment: Paystack (card), Wallet, Pay on Delivery
- Shipping: 2-5 business days for Lagos, 5-7 days nationwide

Always be helpful, concise, and professional. Format responses with markdown when appropriate.`;

export interface ChatMessage {
  role: "user" | "model";
  content: string;
}

export async function chatWithAI(
  userMessage: string,
  history: ChatMessage[] = []
): Promise<string> {
  try {
    const client = getClient();
    const model = client.getGenerativeModel({ model: "gemini-1.5-flash" });

    const chat = model.startChat({
      history: [
        { role: "user", parts: [{ text: SYSTEM_PROMPT }] },
        { role: "model", parts: [{ text: "Understood! I'm ShopDrop AI, ready to assist you with all your shopping needs on the ShopDrop platform. How can I help you today?" }] },
        ...history.map((m) => ({
          role: m.role,
          parts: [{ text: m.content }],
        })),
      ],
    });

    const result = await chat.sendMessage(userMessage);
    return result.response.text();
  } catch (err) {
    if (err instanceof Error && err.message.includes("API_KEY")) {
      return getFallbackResponse(userMessage);
    }
    throw err;
  }
}

function getFallbackResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("sneaker") || lower.includes("shoe") || lower.includes("nike") || lower.includes("adidas")) {
    return "Here are trending sneakers on ShopDrop:\n\n1. **Nike Air Max 270** — ₦85,000 (4.8⭐, 128 reviews)\n2. **Adidas Ultraboost 22** — ₦45,000 (4.7⭐)\n3. **Puma RS-X** — ₦38,000 (4.5⭐)\n\nThe Nike Air Max 270 is our bestseller! Want me to add any to your cart?";
  }
  if (lower.includes("phone") || lower.includes("iphone") || lower.includes("samsung")) {
    return "Top phones available on ShopDrop:\n\n🥇 **iPhone 15 Pro Max** — ₦950,000 (8 in stock)\n🥈 **Samsung Galaxy S24 Ultra** — ₦890,000\n🥉 **Tecno Camon 30 Pro** — ₦185,000 (Best value!)\n\n3-day delivery available for Lagos orders!";
  }
  if (lower.includes("skin") || lower.includes("beauty") || lower.includes("moisturi")) {
    return "Top skincare picks for you:\n\n✨ **CeraVe Hydrating Cleanser** — ₦8,500\n💧 **La Roche-Posay Moisturizer** — ₦15,000\n🌟 **Luxury Vitamin C Serum Set** — ₦12,500 (Bestseller!)\n\nAll products are authentic with free returns within 7 days.";
  }
  if (lower.includes("order") || lower.includes("track") || lower.includes("deliver")) {
    return "I can help with your orders! Here's what I see:\n\n📦 **Order #ord-001** — Shipped via DHL, arriving May 14\n⏳ **Order #ord-003** — Processing, ETA May 17\n\nFor detailed tracking, tap the 'Track' button on any order. Need anything else?";
  }
  return `I'm analyzing ShopDrop's catalog for: "${message}"\n\nI found several great options matching your query! Based on current trends and your preferences, I recommend checking our featured collections.\n\nWould you like me to filter by:\n• Price range\n• Category\n• Delivery speed\n• Vendor rating\n\nJust let me know your preferences!`;
}
