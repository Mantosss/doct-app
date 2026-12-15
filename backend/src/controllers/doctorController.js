
const Doctor = require("../models/Doctor");
const Appointment = require("../models/Appointment");

// GET ALL DOCTORS WITH ACTUALLY AVAILABLE SLOTS
const getDoctors = async (req, res) => {
    try {
        const { search } = req.query;

        let filter = {};

        // Search by doctor name or specialization
        if (search) {
            filter = {
                $or: [
                    { name: { $regex: search, $options: "i" } },
                    {
                        specialization: {
                            $regex: search,
                            $options: "i"
                        }
                    }
                ]
            };
        }

        // Fetch doctors
        const doctors = await Doctor.find(filter);

        // Fetch all currently booked appointments
        const bookedAppointments = await Appointment.find({
            status: "booked"
        }).select("doctorId date time");

        // Create a Set of booked slots
        const bookedSlots = new Set(
            bookedAppointments.map(appointment =>
                `${appointment.doctorId}-${appointment.date}-${appointment.time}`
            )
        );

        // Remove booked slots from doctor availability
        const updatedDoctors = doctors.map(doctor => {
            const availableSlots = doctor.availableSlots.filter(slot => {
                const slotKey =
                    `${doctor._id}-${slot.date}-${slot.time}`;

                return !bookedSlots.has(slotKey);
            });

            return {
                ...doctor.toObject(),
                availableSlots
            };
        });

        res.status(200).json({
            success: true,
            doctors: updatedDoctors
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getDoctors
};
