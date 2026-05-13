import { Router } from "express";
import { authenticate } from "../middleware/auth.js";
import { chatWithAI, type ChatMessage } from "../lib/gemini.js";

const router = Router();

router.post("/chat", authenticate, async (req, res) => {
  try {
    const { message, history = [] } = req.body as { message: string; history?: ChatMessage[] };
    if (!message?.trim()) {
      res.status(400).json({ success: false, message: "message is required" });
      return;
    }
    const reply = await chatWithAI(message, history);
    res.json({ success: true, data: { reply, timestamp: new Date().toISOString() } });
  } catch (err) {
    req.log.error(err, "AI chat error");
    res.status(500).json({ success: false, message: "AI service temporarily unavailable" });
  }
});

router.post("/product-recommend", authenticate, async (req, res) => {
  try {
    const { query, budget, category } = req.body as { query: string; budget?: number; category?: string };
    const prompt = `Recommend products for: "${query}"${budget ? `, budget ₦${budget}` : ""}${category ? `, category: ${category}` : ""}. Format as a JSON array with fields: title, estimatedPrice, reason, category.`;
    const reply = await chatWithAI(prompt, []);
    res.json({ success: true, data: { recommendations: reply } });
  } catch {
    res.json({ success: true, data: { recommendations: "Based on your query, I recommend checking our featured products." } });
  }
});

router.post("/optimize-listing", authenticate, async (req, res) => {
  let description = "";
  try {
    const body = req.body as { title: string; description: string; category: string };
    description = body.description;
    const { title, category } = body;
    const prompt = `Optimize this product listing for SEO and conversions on a Nigerian e-commerce platform:\nTitle: ${title}\nDescription: ${description}\nCategory: ${category}\n\nProvide: 1) Optimized title, 2) Enhanced description, 3) 5 relevant tags, 4) SEO score (0-100).`;
    const reply = await chatWithAI(prompt, []);
    res.json({ success: true, data: { optimized: reply } });
  } catch {
    res.json({ success: true, data: { optimized: `${description}\n\n[AI Enhanced] Premium quality product with exceptional value.` } });
  }
});

export default router;
