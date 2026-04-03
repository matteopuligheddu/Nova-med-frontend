import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Nascondi navbar nelle dashboard
  const hideNavbar =
    location.pathname.startsWith("/admin") ||
    location.pathname.startsWith("/doctor") ||
    location.pathname.startsWith("/patient");

  if (hideNavbar) return null;

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  // Route corrette per ogni ruolo
  const dashboardRoute = {
    ADMIN: "/admin",
    DOCTOR: "/doctor/availability",
    PATIENT: "/patient/book",
  }[user?.role];

  return (
    <nav style={styles.navbar}>
      <div style={styles.left}>
        <h2 style={styles.logo}>NOVA MED</h2>
      </div>

      <div style={styles.right}>
        {/* Utente NON loggato */}
        {!user && (
          <>
            <Link style={styles.link} to="/login">Login</Link>
          </>
        )}

        {/* Utente loggato */}
        {user && (
          <>
            <Link style={styles.link} to={dashboardRoute}>
              Dashboard
            </Link>

            <button style={styles.logoutBtn} onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 20px",
    backgroundColor: "#f8f9fa",
    borderBottom: "1px solid #ddd",
    marginBottom: "20px",
  },
  left: {
    display: "flex",
    alignItems: "center",
  },
  logo: {
    margin: 0,
    color: "#007bff",
    fontWeight: "bold",
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },
  link: {
    textDecoration: "none",
    color: "#333",
    fontWeight: "500",
    padding: "6px 10px",
    borderRadius: "6px",
    transition: "0.2s",
  },
  logoutBtn: {
    padding: "6px 12px",
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "500",
    transition: "0.2s",
  },
};