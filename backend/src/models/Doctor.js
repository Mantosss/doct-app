const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true
        },

        specialization: {
            type: String,
            required: true
        },

        fees: {
            type: Number,
            required: true
        },

        availableSlots: [
            {
                date: {
                    type: String,
                    required: true
                },

                time: {
                    type: String,
                    required: true
                }
            }
        ]
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Doctor", doctorSchema);