import express from "express";
import {
  getAllDoctors,
  createDoctor,
} from "../controllers/doctorController.js";

import authMiddleware, {
  authorizeRoles,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all doctors
router.get("/", getAllDoctors);

// Create doctor (Admin only)
router.post("/", authMiddleware, authorizeRoles("admin"), createDoctor);

export default router;
