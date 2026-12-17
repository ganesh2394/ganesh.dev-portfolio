import express from "express";
import { rateLimit } from "express-rate-limit";

import { loginAdmin, logoutAdmin, getAdminProfile } from "../controllers/authController.js";

import { protectAdmin } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Limit repeated login attempts
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts. Please try again later.",
  },
});

router.post("/login", loginLimiter, loginAdmin);
router.post("/logout", logoutAdmin);
router.get("/me", protectAdmin, getAdminProfile)

export default router;
