
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Doctors() {
    const [doctors, setDoctors] = useState([]);
    const [search, setSearch] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    // Fetch doctors and available slots
    const fetchDoctors = async () => {
        try {
            const response = await api.get(
                `/doctors?search=${encodeURIComponent(search)}`
            );

            setDoctors(response.data.doctors || []);
            setMessage("");

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to load doctors"
            );
        }
    };

    useEffect(() => {
        fetchDoctors();
    }, [search]);

    // Book appointment
    const handleBooking = async (doctorId, date, time) => {
        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login first");
            navigate("/login");
            return;
        }

        try {
            await api.post("/appointments", {
                doctorId,
                date,
                time
            });

            alert("Appointment booked successfully!");

            fetchDoctors();

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Appointment booking failed"
            );

            // Refresh slots in case another user booked it
            fetchDoctors();
        }
    };

    return (
        <div className="doctors-container">
            <h1>Find Your Doctor</h1>

            <input
                type="text"
                placeholder="Search by name or specialization..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-input"
            />

            {message && <p>{message}</p>}

            <div className="doctor-list">
                {doctors.length === 0 && !message ? (
                    <p>No doctors found.</p>
                ) : (
                    doctors.map(doctor => (
                        <div className="doctor-card" key={doctor._id}>
                            <h2>{doctor.name}</h2>

                            <p>
                                Specialization: {doctor.specialization}
                            </p>

                            <p>Consultation Fees: ₹{doctor.fees}</p>

                            <h3>Available Slots</h3>

                            {doctor.availableSlots.length === 0 ? (
                                <p>No available slots.</p>
                            ) : (
                                doctor.availableSlots.map((slot, index) => (
                                    <div className="slot-item" key={index}>
                                        <span>
                                            {slot.date} - {slot.time}
                                        </span>

                                        <button
                                            onClick={() =>
                                                handleBooking(
                                                    doctor._id,
                                                    slot.date,
                                                    slot.time
                                                )
                                            }
                                        >
                                            Book Appointment
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Doctors;
