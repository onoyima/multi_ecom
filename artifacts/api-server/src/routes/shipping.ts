import { Router } from "express";
import { authenticate } from "../middleware/auth.js";

const router = Router();

const CARRIERS = [
  { id: "dhl", name: "DHL Express", logo: "dhl", basePrice: 3500, estimatedDays: "1-2", coverage: "nationwide" },
  { id: "gig", name: "GIG Logistics", logo: "gig", basePrice: 2000, estimatedDays: "2-3", coverage: "nationwide" },
  { id: "redstar", name: "RedStar Express", logo: "redstar", basePrice: 1800, estimatedDays: "2-4", coverage: "nationwide" },
  { id: "sendbox", name: "Sendbox", logo: "sendbox", basePrice: 1500, estimatedDays: "3-5", coverage: "lagos" },
];

router.get("/rates", authenticate, async (req, res) => {
  const { origin = "Lagos", destination, weight = "0.5" } = req.query as Record<string, string>;
  if (!destination) {
    res.status(400).json({ success: false, message: "destination is required" });
    return;
  }
  const weightKg = parseFloat(weight);
  const rates = CARRIERS.map((carrier) => ({
    carrierId: carrier.id,
    carrierName: carrier.name,
    price: Math.round(carrier.basePrice * (1 + weightKg * 0.1) + (destination.toLowerCase() !== "lagos" ? 500 : 0)),
    estimatedDays: carrier.estimatedDays,
    coverage: carrier.coverage,
  }));
  res.json({ success: true, data: { rates, origin, destination } });
});

router.post("/track", authenticate, async (req, res) => {
  const { trackingNumber, carrier } = req.body as { trackingNumber: string; carrier: string };
  if (!trackingNumber) {
    res.status(400).json({ success: false, message: "trackingNumber required" });
    return;
  }
  const mockTracking = {
    trackingNumber,
    carrier,
    status: "In Transit",
    estimatedDelivery: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }),
    events: [
      { status: "Shipment Created", location: "Lagos Sorting Center", timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), completed: true },
      { status: "Picked Up", location: "Lagos Island Hub", timestamp: new Date(Date.now() - 2.5 * 24 * 60 * 60 * 1000).toISOString(), completed: true },
      { status: "In Transit", location: "Lagos Main Hub", timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), completed: true },
      { status: "Out for Delivery", location: "Ikoyi Delivery Center", timestamp: new Date().toISOString(), completed: false },
      { status: "Delivered", location: "Delivery Address", timestamp: undefined, completed: false },
    ],
  };
  res.json({ success: true, data: { tracking: mockTracking } });
});

router.get("/zones", (_req, res) => {
  res.json({
    success: true,
    data: {
      zones: [
        { zone: "Lagos Island & Mainland", states: ["Lagos"], deliveryDays: "1-2", rate: 1500 },
        { zone: "South West", states: ["Ogun", "Oyo", "Osun", "Ondo", "Ekiti"], deliveryDays: "2-3", rate: 2000 },
        { zone: "South East", states: ["Enugu", "Anambra", "Imo", "Abia", "Ebonyi"], deliveryDays: "3-4", rate: 2500 },
        { zone: "South South", states: ["Rivers", "Delta", "Edo", "Cross River", "Akwa Ibom", "Bayelsa"], deliveryDays: "3-4", rate: 2500 },
        { zone: "North Central", states: ["FCT", "Kogi", "Kwara", "Nasarawa", "Niger", "Plateau", "Benue"], deliveryDays: "3-5", rate: 3000 },
        { zone: "North West & North East", states: ["Kano", "Kaduna", "Katsina", "Zamfara", "Sokoto", "Kebbi", "Jigawa", "Bauchi", "Borno", "Adamawa", "Gombe", "Taraba", "Yobe"], deliveryDays: "4-7", rate: 3500 },
      ],
    },
  });
});

export default router;
