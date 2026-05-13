import { Router } from "express";
import { authenticate, requireRole } from "../middleware/auth.js";

const router = Router();

const MOCK_VENDORS = [
  { id: "v1", userId: "v1", shopName: "Kicks Hub NG", email: "kicks@hub.com", status: "approved", products: 34, orders: 412, revenue: 3824000, rating: 4.8, score: 92, createdAt: "2024-01-15" },
  { id: "v2", userId: "v2", shopName: "TechMall NG", email: "tech@mallng.com", status: "approved", products: 87, orders: 1024, revenue: 12840000, rating: 4.9, score: 95, createdAt: "2023-11-20" },
  { id: "v3", userId: "v3", shopName: "GlowUp Beauty", email: "hello@glowup.ng", status: "pending", products: 12, orders: 0, revenue: 0, rating: 0, score: 0, createdAt: "2026-05-01" },
  { id: "v4", userId: "v4", shopName: "HomeGoods NG", email: "info@homegoods.ng", status: "approved", products: 45, orders: 284, revenue: 2180000, rating: 4.7, score: 88, createdAt: "2024-03-10" },
  { id: "v5", userId: "v5", shopName: "FitLife Store", email: "fitlife@ng.com", status: "pending", products: 8, orders: 0, revenue: 0, rating: 0, score: 0, createdAt: "2026-04-28" },
  { id: "u2", userId: "u2", shopName: "Adaeze Fashion Hub", email: "vendor@demo.com", status: "approved", products: 24, orders: 148, revenue: 1425000, rating: 4.6, score: 87, createdAt: "2024-06-01" },
];

router.get("/", authenticate, requireRole("admin"), (req, res) => {
  const { status } = req.query as { status?: string };
  let vendors = [...MOCK_VENDORS];
  if (status && status !== "all") vendors = vendors.filter((v) => v.status === status);
  res.json({ success: true, data: { vendors, total: vendors.length } });
});

router.get("/me", authenticate, requireRole("vendor"), (req, res) => {
  const vendor = MOCK_VENDORS.find((v) => v.userId === req.user!.userId);
  if (!vendor) {
    res.status(404).json({ success: false, message: "Vendor profile not found" });
    return;
  }
  res.json({ success: true, data: { vendor } });
});

router.get("/:id", authenticate, (req, res) => {
  const vendor = MOCK_VENDORS.find((v) => v.id === req.params.id);
  if (!vendor) {
    res.status(404).json({ success: false, message: "Vendor not found" });
    return;
  }
  res.json({ success: true, data: { vendor } });
});

router.post("/apply", authenticate, (req, res) => {
  const { shopName, shopDescription, bankName, accountNumber, accountName } = req.body as {
    shopName: string; shopDescription?: string; bankName: string; accountNumber: string; accountName: string;
  };
  if (!shopName || !bankName || !accountNumber || !accountName) {
    res.status(400).json({ success: false, message: "shopName, bankName, accountNumber, accountName required" });
    return;
  }
  res.status(201).json({ success: true, message: "Vendor application submitted. Review takes 24-48 hours.", data: { applicationId: `VA-${Date.now()}`, status: "pending" } });
});

router.patch("/:id/approve", authenticate, requireRole("admin"), (req, res) => {
  res.json({ success: true, message: "Vendor approved successfully", data: { id: req.params.id, status: "approved" } });
});

router.patch("/:id/reject", authenticate, requireRole("admin"), (req, res) => {
  const { reason } = req.body as { reason?: string };
  res.json({ success: true, message: "Vendor application rejected", data: { id: req.params.id, status: "rejected", reason } });
});

router.patch("/:id/suspend", authenticate, requireRole("admin"), (req, res) => {
  const { reason } = req.body as { reason?: string };
  res.json({ success: true, message: "Vendor suspended", data: { id: req.params.id, status: "suspended", reason } });
});

router.get("/:id/stats", authenticate, (req, res) => {
  const vendor = MOCK_VENDORS.find((v) => v.id === req.params.id || v.userId === req.params.id);
  if (!vendor) {
    res.status(404).json({ success: false, message: "Vendor not found" });
    return;
  }
  res.json({
    success: true,
    data: {
      totalRevenue: vendor.revenue,
      totalOrders: vendor.orders,
      totalProducts: vendor.products,
      rating: vendor.rating,
      withdrawable: Math.floor(vendor.revenue * 0.6),
      inEscrow: Math.floor(vendor.revenue * 0.2),
      pendingPayout: Math.floor(vendor.revenue * 0.2),
    },
  });
});

export default router;
