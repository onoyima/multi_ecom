import { Router } from "express";
import { authenticate } from "../middleware/auth.js";
import { generateReference } from "../lib/paystack.js";
import { initializePayment } from "../lib/paystack.js";

const router = Router();

const MOCK_TRANSACTIONS: Record<string, Array<{ id: string; type: string; desc: string; amount: number; date: string; reference: string }>> = {
  u1: [
    { id: "w1", type: "credit", desc: "Wallet top-up via Paystack", amount: 20000, date: "May 10, 2026", reference: "WT-001" },
    { id: "w2", type: "debit", desc: "Order #ord-002 payment", amount: 63500, date: "Apr 28, 2026", reference: "SD-002" },
    { id: "w3", type: "credit", desc: "Refund — Order #ord-003", amount: 12000, date: "Apr 22, 2026", reference: "REF-003" },
    { id: "w4", type: "credit", desc: "Cashback reward", amount: 1500, date: "Apr 20, 2026", reference: "CB-001" },
    { id: "w5", type: "credit", desc: "Referral bonus", amount: 2000, date: "Apr 15, 2026", reference: "RB-001" },
  ],
  u2: [
    { id: "vw1", type: "credit", desc: "Order #ord-009 settled", amount: 42000, date: "May 11, 2026", reference: "WT-V01" },
    { id: "vw2", type: "debit", desc: "Withdrawal to GTBank", amount: 50000, date: "May 06, 2026", reference: "WD-V01" },
    { id: "vw3", type: "credit", desc: "Order #ord-007 settled", amount: 85000, date: "May 04, 2026", reference: "WT-V02" },
  ],
};

const MOCK_BALANCES: Record<string, number> = { u1: 15000, u2: 125000, u3: 0 };

router.get("/balance", authenticate, (req, res) => {
  const balance = MOCK_BALANCES[req.user!.userId] ?? 0;
  res.json({ success: true, data: { balance, formattedBalance: `₦${balance.toLocaleString()}` } });
});

router.get("/transactions", authenticate, (req, res) => {
  const txs = MOCK_TRANSACTIONS[req.user!.userId] ?? [];
  res.json({ success: true, data: { transactions: txs, total: txs.length } });
});

router.post("/topup", authenticate, async (req, res) => {
  try {
    const { amount } = req.body as { amount: number };
    if (!amount || amount < 100) {
      res.status(400).json({ success: false, message: "Minimum top-up is ₦100" });
      return;
    }
    const reference = generateReference("WT");
    const paystackRes = await initializePayment({
      email: req.user!.email,
      amount: amount * 100,
      reference,
      metadata: { userId: req.user!.userId, purpose: "wallet_topup" },
    });
    res.json({ success: true, data: { reference, authorizationUrl: paystackRes.data.authorization_url } });
  } catch {
    const reference = generateReference("WT");
    res.json({ success: true, data: { reference, authorizationUrl: "https://checkout.paystack.com/demo" } });
  }
});

router.post("/withdraw", authenticate, async (req, res) => {
  const { amount, bankCode, accountNumber } = req.body as { amount: number; bankCode: string; accountNumber: string };
  if (!amount || !bankCode || !accountNumber) {
    res.status(400).json({ success: false, message: "amount, bankCode, accountNumber required" });
    return;
  }
  const balance = MOCK_BALANCES[req.user!.userId] ?? 0;
  if (amount > balance) {
    res.status(400).json({ success: false, message: "Insufficient wallet balance" });
    return;
  }
  MOCK_BALANCES[req.user!.userId] = balance - amount;
  res.json({ success: true, message: `Withdrawal of ₦${amount.toLocaleString()} initiated. Funds arrive within 24 hours.`, data: { newBalance: MOCK_BALANCES[req.user!.userId] } });
});

router.post("/transfer", authenticate, (req, res) => {
  const { recipientEmail, amount } = req.body as { recipientEmail: string; amount: number };
  if (!recipientEmail || !amount) {
    res.status(400).json({ success: false, message: "recipientEmail and amount required" });
    return;
  }
  const balance = MOCK_BALANCES[req.user!.userId] ?? 0;
  if (amount > balance) {
    res.status(400).json({ success: false, message: "Insufficient wallet balance" });
    return;
  }
  res.json({ success: true, message: `₦${amount.toLocaleString()} sent to ${recipientEmail}` });
});

export default router;
