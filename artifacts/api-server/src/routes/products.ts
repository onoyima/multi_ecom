import { Router } from "express";
import { authenticate, requireRole } from "../middleware/auth.js";

const router = Router();

const MOCK_PRODUCTS = [
  { id: "p1", title: "Nike Air Max 270", price: 85000, originalPrice: 105000, rating: 4.8, reviewCount: 128, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", vendorName: "Kicks Hub NG", vendorId: "v1", category: "Shoes", description: "Original Nike Air Max 270. Lightweight, breathable upper with Max Air cushioning.", stock: 24, aiOptimized: true, isDropshipping: false, tags: ["nike", "sneakers", "running"], isActive: true },
  { id: "p2", title: "iPhone 15 Pro Max 256GB", price: 950000, originalPrice: 1100000, rating: 4.9, reviewCount: 312, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400", vendorName: "TechMall NG", vendorId: "v2", category: "Electronics", description: "Apple iPhone 15 Pro Max, 256GB. A17 Pro chip, 48MP camera.", stock: 8, aiOptimized: true, isDropshipping: false, tags: ["apple", "iphone", "smartphone"], isActive: true },
  { id: "p3", title: "Adidas Floral Summer Dress", price: 18500, originalPrice: 25000, rating: 4.5, reviewCount: 67, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400", vendorName: "Adaeze Fashion Hub", vendorId: "u2", category: "Fashion", description: "Lightweight floral sundress perfect for Lagos heat.", stock: 45, aiOptimized: false, isDropshipping: false, tags: ["dress", "fashion", "summer"], isActive: true },
  { id: "p4", title: "Samsung 55\" 4K Smart TV", price: 320000, originalPrice: 380000, rating: 4.7, reviewCount: 89, image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400", vendorName: "TechMall NG", vendorId: "v2", category: "Electronics", description: "Samsung 55-inch Crystal UHD 4K Smart TV.", stock: 12, aiOptimized: true, isDropshipping: true, tags: ["samsung", "tv", "4k"], isActive: true },
  { id: "p5", title: "Luxury Face Serum Set", price: 12500, originalPrice: 18000, rating: 4.6, reviewCount: 203, image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400", vendorName: "GlowUp Beauty", vendorId: "v3", category: "Beauty", description: "Complete skincare set with Vitamin C, Retinol & Hyaluronic Acid.", stock: 78, aiOptimized: true, isDropshipping: true, tags: ["skincare", "beauty", "serum"], isActive: true },
  { id: "p6", title: "Portable Bluetooth Speaker", price: 35000, originalPrice: 45000, rating: 4.4, reviewCount: 156, image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400", vendorName: "TechMall NG", vendorId: "v2", category: "Electronics", description: "360° surround sound, 24hr battery, waterproof IPX7.", stock: 31, aiOptimized: false, isDropshipping: false, tags: ["speaker", "bluetooth", "audio"], isActive: true },
  { id: "p7", title: "Men's Agbada Set", price: 45000, originalPrice: 60000, rating: 4.3, reviewCount: 34, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400", vendorName: "Adaeze Fashion Hub", vendorId: "u2", category: "Fashion", description: "Traditional Nigerian Agbada 3-piece set. Hand-embroidered.", stock: 15, aiOptimized: false, isDropshipping: false, tags: ["agbada", "traditional", "fashion"], isActive: true },
  { id: "p8", title: "Smart Watch Pro X", price: 65000, originalPrice: 85000, rating: 4.6, reviewCount: 92, image: "https://images.unsplash.com/photo-1581553680321-4fffae59fccd?w=400", vendorName: "TechMall NG", vendorId: "v2", category: "Electronics", description: "Heart rate monitor, GPS, 7-day battery, water resistant.", stock: 19, aiOptimized: true, isDropshipping: false, tags: ["smartwatch", "fitness", "tech"], isActive: true },
];

router.get("/", (req, res) => {
  const { category, search, sort, page = "1", limit = "20", vendorId } = req.query as Record<string, string>;
  let products = [...MOCK_PRODUCTS];
  if (category) products = products.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  if (vendorId) products = products.filter((p) => p.vendorId === vendorId);
  if (search) products = products.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()) || p.tags.some((t) => t.includes(search.toLowerCase())));
  if (sort === "price_asc") products.sort((a, b) => a.price - b.price);
  else if (sort === "price_desc") products.sort((a, b) => b.price - a.price);
  else if (sort === "rating") products.sort((a, b) => b.rating - a.rating);
  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const start = (pageNum - 1) * limitNum;
  const paginated = products.slice(start, start + limitNum);
  res.json({ success: true, data: { products: paginated, total: products.length, page: pageNum, pages: Math.ceil(products.length / limitNum) } });
});

router.get("/:id", (req, res) => {
  const product = MOCK_PRODUCTS.find((p) => p.id === req.params.id);
  if (!product) {
    res.status(404).json({ success: false, message: "Product not found" });
    return;
  }
  res.json({ success: true, data: { product } });
});

router.post("/", authenticate, requireRole("vendor", "admin"), (req, res) => {
  const { title, price, category, description, stock, isDropshipping = false } = req.body as {
    title: string; price: number; category: string; description: string; stock: number; isDropshipping?: boolean;
  };
  if (!title || !price || !category) {
    res.status(400).json({ success: false, message: "title, price, category are required" });
    return;
  }
  const newProduct = { id: `p${Date.now()}`, title, price, originalPrice: price, rating: 0, reviewCount: 0, image: "", vendorName: "Your Shop", vendorId: req.user!.userId, category, description, stock: stock ?? 0, aiOptimized: false, isDropshipping, tags: [], isActive: true };
  res.status(201).json({ success: true, data: { product: newProduct }, message: "Product created" });
});

router.put("/:id", authenticate, requireRole("vendor", "admin"), (req, res) => {
  res.json({ success: true, message: "Product updated", data: { id: req.params.id, ...req.body } });
});

router.delete("/:id", authenticate, requireRole("vendor", "admin"), (req, res) => {
  res.json({ success: true, message: "Product deleted" });
});

router.post("/:id/ai-optimize", authenticate, requireRole("vendor", "admin"), (req, res) => {
  const { description } = req.body as { description: string };
  const optimized = `${description}\n\n[AI Enhanced] This premium product delivers exceptional quality. Carefully curated to meet the highest standards, featuring superior materials and craftsmanship. Ships securely with a 30-day satisfaction guarantee.`;
  res.json({ success: true, data: { optimizedDescription: optimized, seoScore: 87, suggestions: ["Add more keywords", "Include size chart", "Add 3 more photos"] } });
});

export default router;
