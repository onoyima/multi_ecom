import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import authRouter from "./auth.js";
import productsRouter from "./products.js";
import ordersRouter from "./orders.js";
import paymentsRouter from "./payments.js";
import walletRouter from "./wallet.js";
import aiRouter from "./ai.js";
import vendorsRouter from "./vendors.js";
import adminRouter from "./admin.js";
import shippingRouter from "./shipping.js";
import reviewsRouter from "./reviews.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/auth", authRouter);
router.use("/products", productsRouter);
router.use("/orders", ordersRouter);
router.use("/payments", paymentsRouter);
router.use("/wallet", walletRouter);
router.use("/ai", aiRouter);
router.use("/vendors", vendorsRouter);
router.use("/admin", adminRouter);
router.use("/shipping", shippingRouter);
router.use("/reviews", reviewsRouter);

export default router;
