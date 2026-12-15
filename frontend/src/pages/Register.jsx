
import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Register() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [otp, setOtp] = useState("");
    const [showOtp, setShowOtp] = useState(false);
    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // REGISTER USER
    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post("/register", formData);

            setMessage(response.data.message);
            setShowOtp(true);

            // Demo only: backend returns OTP in its response.
            alert("Your demo OTP is: " + response.data.otp);

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Registration failed"
            );
        }
    };

    // VERIFY EMAIL
    const handleVerifyOtp = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post("/verify-email", {
                email: formData.email,
                otp
            });

            setMessage(response.data.message);
            setShowOtp(false);

        } catch (error) {
            setMessage(
                error.response?.data?.message || "OTP verification failed"
            );
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>Create Account</h2>

                {message && <p>{message}</p>}

                {!showOtp ? (
                    <form onSubmit={handleRegister}>
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />

                        <button type="submit">Register</button>
                    </form>
                ) : (
                    <form onSubmit={handleVerifyOtp}>
                        <h3>Verify Your Email</h3>

                        <input
                            type="text"
                            placeholder="Enter 6-digit OTP"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            maxLength="6"
                            required
                        />

                        <button type="submit">Verify OTP</button>
                    </form>
                )}

                <p>
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
}

export default Register;
