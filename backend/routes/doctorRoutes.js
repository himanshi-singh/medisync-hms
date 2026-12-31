import express from "express";

import {
  getAllDoctors,
  createDoctor,
  updateDoctor,
  deleteDoctor,
} from "../controllers/doctorController.js";

import authMiddleware, {
  authorizeRoles,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all doctors
router.get("/", getAllDoctors);

// Create doctor (Admin only)
router.post("/", authMiddleware, authorizeRoles("admin"), createDoctor);

// Update doctor (Admin only)
router.put("/:id", authMiddleware, authorizeRoles("admin"), updateDoctor);

// Delete doctor (Admin only)
router.delete("/:id", authMiddleware, authorizeRoles("admin"), deleteDoctor);

export default router;
