
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const navigate = useNavigate();

    const { token, user, logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <Link to="/" className="logo">
                Doctor Appointment
            </Link>

            <div className="nav-links">
                <Link to="/">Doctors</Link>

                {token && user?.role === "user" && (
                    <Link to="/my-appointments">
                        My Appointments
                    </Link>
                )}

                {token && user?.role === "admin" && (
                    <Link to="/admin">
                        Admin Dashboard
                    </Link>
                )}

                {!token ? (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                ) : (
                    <>
                        <span>Hi, {user?.name}</span>

                        <button onClick={handleLogout}>
                            Logout
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
