
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AdminDashboard() {
    const [appointments, setAppointments] = useState([]);
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    // Fetch all appointments
    const fetchAppointments = async () => {
        try {
            const response = await api.get(
                "/appointments/all-appointments",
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
        const user = JSON.parse(
            localStorage.getItem("user") || "null"
        );

        if (!token || user?.role !== "admin") {
            navigate("/login");
            return;
        }

        fetchAppointments();
    }, []);

    return (
        <div className="doctors-container">
            <h1>Admin Dashboard</h1>

            <h3>Total Appointments: {appointments.length}</h3>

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
                                Patient:{" "}
                                {appointment.userId?.name ||
                                    "User unavailable"}
                            </h2>

                            <p>
                                Email: {appointment.userId?.email}
                            </p>

                            <p>
                                Doctor:{" "}
                                {appointment.doctorId?.name}
                            </p>

                            <p>
                                Specialization:{" "}
                                {appointment.doctorId?.specialization}
                            </p>

                            <p>Date: {appointment.date}</p>
                            <p>Time: {appointment.time}</p>
                            <p>Status: {appointment.status}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default AdminDashboard;
