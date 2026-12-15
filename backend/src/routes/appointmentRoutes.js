
const express = require("express");

const router = express.Router();

const {
    bookAppointment,
    getMyAppointments,
    getAllAppointments,
    cancelAppointment,
} = require("../controllers/appointmentController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/roleMiddleware");

// User routes
router.post("/", authMiddleware, bookAppointment);

router.get("/my-appointments", authMiddleware, getMyAppointments);

router.patch("/:id/cancel", authMiddleware, cancelAppointment);

// Admin route
router.get(
    "/all-appointments",
    authMiddleware,
    adminMiddleware,
    getAllAppointments
);

module.exports = router;
