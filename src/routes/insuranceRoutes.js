import { Router } from "express";
import { buyPolicy, withdrawPayout, updateFlightStatus } from "../controllers/insuranceController.js";

const router = Router();

router.post("/buy-policy", buyPolicy);
router.post("/withdraw", withdrawPayout);
router.post("/update-flight", updateFlightStatus);

export default router;
