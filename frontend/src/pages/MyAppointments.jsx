
import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function MyAppointments() {
    const [appointments, setAppointments] = useState([]);
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    // Fetch user's appointments
    const fetchAppointments = async () => {
        try {
            const response = await api.get(
                "/appointments/my-appointments",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setAppointments(
                response.data.appointments || response.data
            );
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to load appointments"
            );
        }
    };

    useEffect(() => {
        if (!token) {
            navigate("/login");
            return;
        }

        fetchAppointments();
    }, []);

    // Cancel appointment
    const handleCancel = async (appointmentId) => {
        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this appointment?"
        );

        if (!confirmCancel) return;

        try {
            const response = await api.patch(
                `/appointments/${appointmentId}/cancel`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);
            fetchAppointments();

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to cancel appointment"
            );
        }
    };

    return (
        <div className="doctors-container">
            <h1>My Appointments</h1>

            {message && <p>{message}</p>}

            {appointments.length === 0 ? (
                <p>No appointments found.</p>
            ) : (
                <div className="doctor-list">
                    {appointments.map((appointment) => (
                        <div
                            className="doctor-card"
                            key={appointment._id}
                        >
                            <h2>
                                {appointment.doctorId?.name ||
                                    "Doctor unavailable"}
                            </h2>

                            <p>
                                Specialization:{" "}
                                {appointment.doctorId?.specialization}
                            </p>

                            <p>Date: {appointment.date}</p>
                            <p>Time: {appointment.time}</p>
                            <p>Status: {appointment.status}</p>

                            {appointment.status === "booked" && (
                                <button
                                    onClick={() =>
                                        handleCancel(appointment._id)
                                    }
                                >
                                    Cancel Appointment
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default MyAppointments;
