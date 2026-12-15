
const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");

// BOOK APPOINTMENT
const bookAppointment = async (req, res) => {
    try {
        const { doctorId, date, time } = req.body;

        if (!doctorId || !date || !time) {
            return res.status(400).json({
                success: false,
                message: "Doctor, date and time are required"
            });
        }

        // Check doctor exists
        const doctor = await Doctor.findById(doctorId);

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: "Doctor not found"
            });
        }

        // Check doctor availability
        const slotExists = doctor.availableSlots.some(
            slot => slot.date === date && slot.time === time
        );

        if (!slotExists) {
            return res.status(400).json({
                success: false,
                message: "This slot is not available"
            });
        }

        // Create appointment
        // Unique index prevents simultaneous double booking
        const appointment = await Appointment.create({
            userId: req.user.id,
            doctorId,
            date,
            time
        });

        res.status(201).json({
            success: true,
            message: "Appointment booked successfully",
            appointment
        });

    } catch (error) {

        // Duplicate booking error
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "This time slot is already booked"
            });
        }

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET MY APPOINTMENTS
const getMyAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({
            userId: req.user.id
        })
        .populate("doctorId", "name specialization fees")
        .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: appointments.length,
            appointments
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET ALL APPOINTMENTS (ADMIN)
const getAllAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find()
            .populate("userId", "name email")
            .populate("doctorId", "name specialization fees")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: appointments.length,
            appointments
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const cancelAppointment = async (req, res) => {
    try {
        const { id } = req.params;

        const appointment = await Appointment.findOne({
            _id: id,
            userId: req.user.id
        });

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            });
        }

        if (appointment.status === "cancelled") {
            return res.status(400).json({
                success: false,
                message: "Appointment already cancelled"
            });
        }

        appointment.status = "cancelled";

        await appointment.save();

        res.status(200).json({
            success: true,
            message: "Appointment cancelled successfully",
            appointment
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    bookAppointment,
    getMyAppointments,
    getAllAppointments,
    cancelAppointment
};
