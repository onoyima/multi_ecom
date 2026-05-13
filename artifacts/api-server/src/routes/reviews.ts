import { Router } from "express";
import { authenticate } from "../middleware/auth.js";

const router = Router();

const MOCK_REVIEWS: Record<string, Array<{ id: string; userId: string; userName: string; rating: number; title: string; body: string; isVerified: boolean; createdAt: string }>> = {
  p1: [
    { id: "r1", userId: "u1", userName: "Chidi O.", rating: 5, title: "Excellent sneakers!", body: "Great quality, true to size. Delivery was fast!", isVerified: true, createdAt: "May 01, 2026" },
    { id: "r2", userId: "u4", userName: "Ngozi A.", rating: 4, title: "Good but sole is slightly stiff", body: "Love the design. Comfortable after breaking in.", isVerified: true, createdAt: "Apr 22, 2026" },
  ],
  p2: [
    { id: "r3", userId: "u1", userName: "Chidi O.", rating: 5, title: "Best phone ever!", body: "Sealed in box. Camera is incredible.", isVerified: true, createdAt: "Apr 30, 2026" },
  ],
};

router.get("/product/:productId", (req, res) => {
  const reviews = MOCK_REVIEWS[req.params.productId] ?? [];
  const avgRating = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  res.json({ success: true, data: { reviews, total: reviews.length, avgRating: Math.round(avgRating * 10) / 10 } });
});

router.post("/", authenticate, (req, res) => {
  const { productId, orderId, rating, title, body } = req.body as {
    productId: string; orderId?: string; rating: number; title?: string; body?: string;
  };
  if (!productId || !rating || rating < 1 || rating > 5) {
    res.status(400).json({ success: false, message: "productId and rating (1-5) are required" });
    return;
  }
  const newReview = {
    id: `r${Date.now()}`,
    userId: req.user!.userId,
    userName: "You",
    orderId,
    rating,
    title: title ?? "",
    body: body ?? "",
    isVerified: !!orderId,
    createdAt: new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }),
  };
  if (!MOCK_REVIEWS[productId]) MOCK_REVIEWS[productId] = [];
  MOCK_REVIEWS[productId]!.unshift(newReview);
  res.status(201).json({ success: true, message: "Review submitted successfully", data: { review: newReview } });
});

export default router;
