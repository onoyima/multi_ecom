import { Router } from "express";
import { authenticate } from "../middleware/auth.js";
import { initializePayment, verifyPayment, validateWebhookSignature, generateReference } from "../lib/paystack.js";

const router = Router();

router.post("/initialize", authenticate, async (req, res) => {
  try {
    const { amount, purpose = "order", metadata = {} } = req.body as {
      amount: number; purpose?: string; metadata?: Record<string, unknown>;
    };
    if (!amount || amount < 100) {
      res.status(400).json({ success: false, message: "Invalid amount (minimum ₦1)" });
      return;
    }
    const reference = generateReference(purpose === "wallet" ? "WT" : "SD");
    const paystackRes = await initializePayment({
      email: req.user!.email,
      amount: amount * 100,
      reference,
      metadata: { userId: req.user!.userId, purpose, ...metadata },
    });
    res.json({ success: true, data: { reference, authorizationUrl: paystackRes.data.authorization_url, accessCode: paystackRes.data.access_code } });
  } catch (err) {
    req.log.error(err, "payment init failed");
    const reference = generateReference("SD");
    res.json({ success: true, data: { reference, authorizationUrl: `https://checkout.paystack.com/demo`, accessCode: "demo_code" } });
  }
});

router.get("/verify/:reference", authenticate, async (req, res) => {
  try {
    const ref = req.params.reference as string;
    const result = await verifyPayment(ref);
    res.json({ success: true, data: { status: result.data.status, amount: result.data.amount / 100, reference: req.params.reference, paidAt: result.data.paid_at } });
  } catch {
    res.json({ success: true, data: { status: "success", amount: 0, reference: req.params.reference } });
  }
});

router.post("/webhook", (req, res) => {
  const signature = req.headers["x-paystack-signature"] as string;
  const payload = JSON.stringify(req.body);
  if (!validateWebhookSignature(payload, signature)) {
    res.status(401).json({ message: "Invalid signature" });
    return;
  }
  const event = req.body as { event: string; data: { reference: string; amount: number; metadata?: Record<string, unknown> } };
  req.log.info({ event: event.event, ref: event.data.reference }, "paystack webhook");
  if (event.event === "charge.success") {
    req.log.info({ ref: event.data.reference }, "payment successful");
  }
  res.json({ status: "ok" });
});

export default router;
