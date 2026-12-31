import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";
import authMiddleware, {
  authorizeRoles,
} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

// Protected profile route
router.get("/profile", authMiddleware, (req, res) => {
  res.status(200).json({
    message: "Protected route accessed successfully!",
    user: req.user,
  });
});

// Admin-only route
router.get("/admin", authMiddleware, authorizeRoles("admin"), (req, res) => {
  res.status(200).json({
    message: "Welcome Admin!",
  });
});

export default router;
