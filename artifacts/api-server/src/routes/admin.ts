import { Router } from "express";
import { authenticate, requireRole } from "../middleware/auth.js";

const router = Router();

router.get("/dashboard", authenticate, requireRole("admin"), (_req, res) => {
  res.json({
    success: true,
    data: {
      stats: {
        totalUsers: 4821,
        totalVendors: 6,
        totalOrders: 2312,
        totalRevenue: 28450000,
        activeListings: 210,
        pendingVendors: 2,
        openDisputes: 3,
        monthlyRevenue: 4820000,
        monthlyOrders: 412,
        growth: { users: 12.4, revenue: 18.2, orders: 9.7 },
      },
      revenueChart: [
        { month: "Jan", revenue: 2100000 },
        { month: "Feb", revenue: 2450000 },
        { month: "Mar", revenue: 3120000 },
        { month: "Apr", revenue: 3680000 },
        { month: "May", revenue: 4820000 },
      ],
      topVendors: [
        { id: "v2", name: "TechMall NG", revenue: 12840000, orders: 1024 },
        { id: "v1", name: "Kicks Hub NG", revenue: 3824000, orders: 412 },
        { id: "v4", name: "HomeGoods NG", revenue: 2180000, orders: 284 },
      ],
      recentOrders: [
        { id: "ord-001", customer: "Chidi Okeke", total: 87500, status: "shipped", date: "May 10" },
        { id: "ord-002", customer: "Chidi Okeke", total: 63500, status: "delivered", date: "Apr 28" },
        { id: "ord-003", customer: "Chidi Okeke", total: 67500, status: "processing", date: "May 07" },
      ],
    },
  });
});

router.get("/users", authenticate, requireRole("admin"), (req, res) => {
  const { search, role, page = "1" } = req.query as Record<string, string>;
  const USERS = [
    { id: "u1", name: "Chidi Okeke", email: "customer@demo.com", role: "customer", isActive: true, walletBalance: 15000, kycStatus: "verified", createdAt: "2024-01-10", orders: 4 },
    { id: "u2", name: "Adaeze Okonkwo", email: "vendor@demo.com", role: "vendor", isActive: true, walletBalance: 125000, kycStatus: "verified", createdAt: "2024-06-01", orders: 148 },
    { id: "u3", name: "Emeka Admin", email: "admin@demo.com", role: "admin", isActive: true, walletBalance: 0, kycStatus: "verified", createdAt: "2023-11-01", orders: 0 },
    { id: "u4", name: "Ngozi Adeyemi", email: "ngozi@example.com", role: "customer", isActive: true, walletBalance: 8500, kycStatus: "pending", createdAt: "2025-02-14", orders: 2 },
    { id: "u5", name: "Tunde Bello", email: "tunde@example.com", role: "customer", isActive: false, walletBalance: 0, kycStatus: "rejected", createdAt: "2025-01-22", orders: 0 },
  ];
  let users = [...USERS];
  if (search) users = users.filter((u) => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));
  if (role && role !== "all") users = users.filter((u) => u.role === role);
  res.json({ success: true, data: { users, total: users.length } });
});

router.patch("/users/:id/suspend", authenticate, requireRole("admin"), (req, res) => {
  res.json({ success: true, message: "User suspended", data: { id: req.params.id, isActive: false } });
});

router.patch("/users/:id/activate", authenticate, requireRole("admin"), (req, res) => {
  res.json({ success: true, message: "User activated", data: { id: req.params.id, isActive: true } });
});

router.get("/disputes", authenticate, requireRole("admin"), (_req, res) => {
  res.json({
    success: true,
    data: {
      disputes: [
        { id: "d1", orderId: "ord-002", customer: "Chidi Okeke", vendor: "TechMall NG", subject: "Product not as described", description: "The iPhone received has a cracked screen.", status: "open", createdAt: "May 02, 2026" },
        { id: "d2", orderId: "ord-005", customer: "Ngozi Adeyemi", vendor: "Kicks Hub NG", subject: "Wrong item delivered", description: "Received size 43 instead of size 42.", status: "investigating", createdAt: "Apr 30, 2026" },
        { id: "d3", orderId: "ord-007", customer: "Tunde Bello", vendor: "GlowUp Beauty", subject: "Refund not received", description: "Return was approved 2 weeks ago but no refund.", status: "open", createdAt: "Apr 25, 2026" },
        { id: "d4", orderId: "ord-009", customer: "Chidi Okeke", vendor: "HomeGoods NG", subject: "Damaged packaging", description: "Item arrived with broken packaging but product intact.", status: "resolved", resolution: "Partial refund of ₦2,500 issued.", createdAt: "Apr 18, 2026" },
      ],
      stats: { open: 2, investigating: 1, resolved: 1, total: 4 },
    },
  });
});

router.patch("/disputes/:id/resolve", authenticate, requireRole("admin"), (req, res) => {
  const { resolution } = req.body as { resolution: string };
  if (!resolution) {
    res.status(400).json({ success: false, message: "resolution text required" });
    return;
  }
  res.json({ success: true, message: "Dispute resolved", data: { id: req.params.id, status: "resolved", resolution } });
});

router.patch("/disputes/:id/escalate", authenticate, requireRole("admin"), (req, res) => {
  res.json({ success: true, message: "Dispute escalated to senior team", data: { id: req.params.id, status: "investigating" } });
});

router.get("/revenue", authenticate, requireRole("admin"), (_req, res) => {
  res.json({
    success: true,
    data: {
      totalRevenue: 28450000,
      platformCommission: 2845000,
      vendorPayouts: 22760000,
      pendingPayouts: 2845000,
      monthlyBreakdown: [
        { month: "Jan 2026", gross: 2100000, commission: 210000, payouts: 1680000 },
        { month: "Feb 2026", gross: 2450000, commission: 245000, payouts: 1960000 },
        { month: "Mar 2026", gross: 3120000, commission: 312000, payouts: 2496000 },
        { month: "Apr 2026", gross: 3680000, commission: 368000, payouts: 2944000 },
        { month: "May 2026", gross: 4820000, commission: 482000, payouts: 3856000 },
      ],
    },
  });
});

export default router;
