import { Router } from "express";
import { hashPassword, comparePassword, signToken } from "../lib/auth.js";
import { authenticate } from "../middleware/auth.js";

const router = Router();

const DEMO_USERS = [
  { id: "u1", name: "Chidi Okeke", email: "customer@demo.com", role: "customer" as const, walletBalance: 15000, kycStatus: "verified" },
  { id: "u2", name: "Adaeze Okonkwo", email: "vendor@demo.com", role: "vendor" as const, walletBalance: 125000, kycStatus: "verified" },
  { id: "u3", name: "Emeka Admin", email: "admin@demo.com", role: "admin" as const, walletBalance: 0, kycStatus: "verified" },
];

router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role = "customer" } = req.body as {
      name: string; email: string; password: string; role?: string;
    };
    if (!name || !email || !password) {
      res.status(400).json({ success: false, message: "Name, email and password are required" });
      return;
    }
    if (password.length < 6) {
      res.status(400).json({ success: false, message: "Password must be at least 6 characters" });
      return;
    }
    const existing = DEMO_USERS.find((u) => u.email === email);
    if (existing) {
      res.status(409).json({ success: false, message: "Email already registered" });
      return;
    }
    const passwordHash = await hashPassword(password);
    const newUser = {
      id: `u${Date.now()}`,
      name,
      email,
      passwordHash,
      role: (role === "vendor" ? "vendor" : "customer") as "customer" | "vendor",
      walletBalance: 0,
      kycStatus: "pending",
    };
    const token = signToken({ userId: newUser.id, email: newUser.email, role: newUser.role });
    res.status(201).json({
      success: true,
      message: "Account created successfully",
      data: {
        token,
        user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role, walletBalance: 0, kycStatus: "pending" },
      },
    });
  } catch (err) {
    req.log.error(err, "register error");
    res.status(500).json({ success: false, message: "Registration failed" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body as { email: string; password: string };
    if (!email || !password) {
      res.status(400).json({ success: false, message: "Email and password are required" });
      return;
    }
    const demoUser = DEMO_USERS.find((u) => u.email === email);
    if (demoUser) {
      const token = signToken({ userId: demoUser.id, email: demoUser.email, role: demoUser.role });
      res.json({
        success: true,
        data: { token, user: demoUser },
      });
      return;
    }
    res.status(401).json({ success: false, message: "Invalid email or password" });
  } catch (err) {
    req.log.error(err, "login error");
    res.status(500).json({ success: false, message: "Login failed" });
  }
});

router.get("/me", authenticate, (req, res) => {
  const user = DEMO_USERS.find((u) => u.id === req.user!.userId);
  if (!user) {
    res.status(404).json({ success: false, message: "User not found" });
    return;
  }
  res.json({ success: true, data: { user } });
});

router.post("/logout", authenticate, (_req, res) => {
  res.json({ success: true, message: "Logged out successfully" });
});

export default router;
