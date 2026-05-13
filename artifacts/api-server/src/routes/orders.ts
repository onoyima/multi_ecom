import { Router } from "express";
import { authenticate, requireRole } from "../middleware/auth.js";

const router = Router();

const MOCK_ORDERS = [
  { id: "ord-001", customerId: "u1", status: "shipped", paymentStatus: "paid", paymentMethod: "paystack", subtotal: 85000, shippingFee: 2500, total: 87500, shippingAddress: "15 Banana Island Road, Ikoyi, Lagos", trackingNumber: "DHL-NG-29847651", carrier: "DHL Express", estimatedDelivery: "May 14, 2026", date: "May 10, 2026", items: [{ title: "Nike Air Max 270", qty: 1, price: 85000, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400", productId: "p1", vendorId: "v1" }] },
  { id: "ord-002", customerId: "u1", status: "delivered", paymentStatus: "paid", paymentMethod: "wallet", subtotal: 63500, shippingFee: 0, total: 63500, shippingAddress: "15 Banana Island Road, Ikoyi, Lagos", trackingNumber: "GIG-NG-11928374", carrier: "GIG Logistics", date: "Apr 28, 2026", items: [{ title: "iPhone 15 Pro Max 256GB", qty: 1, price: 50000, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400", productId: "p2", vendorId: "v2" }, { title: "Luxury Face Serum Set", qty: 1, price: 12500, image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400", productId: "p5", vendorId: "v3" }] },
  { id: "ord-003", customerId: "u1", status: "processing", paymentStatus: "paid", paymentMethod: "paystack", subtotal: 65000, shippingFee: 2500, total: 67500, shippingAddress: "15 Banana Island Road, Ikoyi, Lagos", estimatedDelivery: "May 17, 2026", date: "May 07, 2026", items: [{ title: "Smart Watch Pro X", qty: 1, price: 65000, image: "https://images.unsplash.com/photo-1581553680321-4fffae59fccd?w=400", productId: "p8", vendorId: "v2" }] },
  { id: "ord-004", customerId: "u1", status: "pending", paymentStatus: "pending", paymentMethod: "pod", subtotal: 35000, shippingFee: 3000, total: 38000, shippingAddress: "15 Banana Island Road, Ikoyi, Lagos", date: "May 12, 2026", items: [{ title: "Portable Bluetooth Speaker", qty: 1, price: 35000, image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400", productId: "p6", vendorId: "v2" }] },
];

router.get("/", authenticate, (req, res) => {
  const { status, page = "1", limit = "20" } = req.query as Record<string, string>;
  let orders = [...MOCK_ORDERS];
  if (req.user!.role === "customer") orders = orders.filter((o) => o.customerId === req.user!.userId);
  if (status && status !== "all") orders = orders.filter((o) => o.status === status);
  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const start = (pageNum - 1) * limitNum;
  res.json({ success: true, data: { orders: orders.slice(start, start + limitNum), total: orders.length } });
});

router.get("/:id", authenticate, (req, res) => {
  const order = MOCK_ORDERS.find((o) => o.id === req.params.id);
  if (!order) {
    res.status(404).json({ success: false, message: "Order not found" });
    return;
  }
  const tracking = {
    events: [
      { status: "Order Placed", description: "Your order has been received and is being processed", timestamp: "May 10, 2026 09:12", location: "Lagos, NG", completed: true },
      { status: "Payment Confirmed", description: "Payment of ₦87,500 verified via Paystack", timestamp: "May 10, 2026 09:15", location: "Lagos, NG", completed: true },
      { status: "Order Confirmed", description: "Vendor has confirmed and is preparing your order", timestamp: "May 10, 2026 11:30", location: "Lagos, NG", completed: order.status !== "pending" },
      { status: "Processing", description: "Items are being packed and prepared for shipment", timestamp: "May 11, 2026 14:00", location: "Lagos, NG", completed: ["processing", "shipped", "delivered"].includes(order.status) },
      { status: "Shipped", description: `Dispatched via ${order.carrier ?? "carrier"}. Tracking: ${order.trackingNumber ?? "N/A"}`, timestamp: "May 12, 2026 08:45", location: "Lagos, NG", completed: ["shipped", "delivered"].includes(order.status) },
      { status: "Out for Delivery", description: "Your package is out for delivery", timestamp: "May 14, 2026 07:30", location: "Ikoyi, Lagos", completed: order.status === "delivered" },
      { status: "Delivered", description: "Package delivered successfully. Thank you for shopping with ShopDrop!", timestamp: order.status === "delivered" ? "May 14, 2026 13:22" : undefined, location: "15 Banana Island Road, Ikoyi", completed: order.status === "delivered" },
    ],
  };
  res.json({ success: true, data: { order, tracking } });
});

router.post("/", authenticate, (req, res) => {
  const { items, shippingAddress, paymentMethod, total, shippingFee = 2500 } = req.body as {
    items: Array<{ productId: string; title: string; qty: number; price: number; image: string }>;
    shippingAddress: string; paymentMethod: string; total: number; shippingFee?: number;
  };
  if (!items?.length || !shippingAddress || !paymentMethod) {
    res.status(400).json({ success: false, message: "items, shippingAddress, paymentMethod are required" });
    return;
  }
  const newOrder = {
    id: `ord-${Date.now().toString().slice(-6)}`,
    customerId: req.user!.userId,
    status: "pending",
    paymentStatus: paymentMethod === "pod" ? "pending" : "paid",
    paymentMethod,
    subtotal: total - shippingFee,
    shippingFee,
    total,
    shippingAddress,
    date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }),
    estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }),
    items,
  };
  res.status(201).json({ success: true, data: { order: newOrder }, message: "Order placed successfully" });
});

router.patch("/:id/status", authenticate, requireRole("vendor", "admin"), (req, res) => {
  const { status, trackingNumber, carrier } = req.body as { status: string; trackingNumber?: string; carrier?: string };
  res.json({ success: true, message: `Order status updated to ${status}`, data: { id: req.params.id, status, trackingNumber, carrier } });
});

router.post("/:id/cancel", authenticate, (req, res) => {
  res.json({ success: true, message: "Order cancellation requested", data: { id: req.params.id, status: "cancelled" } });
});

export default router;
