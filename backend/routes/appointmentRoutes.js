import express from "express";

import {
  bookAppointment,
  getMyAppointments,
  updateAppointmentStatus,
  getAllAppointments,
  getDoctorAppointments,
} from "../controllers/appointmentController.js";

import authMiddleware, {
  authorizeRoles,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Book appointment (Patient only)
router.post("/", authMiddleware, authorizeRoles("patient"), bookAppointment);

// Get patient's appointments
router.get("/my", authMiddleware, authorizeRoles("patient"), getMyAppointments);

// Update appointment status (Admin only)
router.put(
  "/:id/status",
  authMiddleware,
  authorizeRoles("admin"),
  updateAppointmentStatus,
);

// Get all appointments (Admin only)
router.get("/", authMiddleware, authorizeRoles("admin"), getAllAppointments);

// Get doctor's appointments (Doctor only)
router.get(
  "/doctor",
  authMiddleware,
  authorizeRoles("doctor"),
  getDoctorAppointments,
);

export default router;
