import DashboardLayout from "../components/DashboardLayout";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Unauthorized() {
  const { user } = useAuth();

  // Destinazione intelligente in base al ruolo
  const getHomeLink = () => {
    if (!user) return "/";
    if (user.role === "ADMIN") return "/admin";
    if (user.role === "DOCTOR") return "/doctor";
    if (user.role === "PATIENT") return "/patient";
    return "/";
  };

  return (
    <DashboardLayout title="Accesso negato">
      <div style={styles.container}>
        <h2 style={styles.title}>Non hai i permessi per accedere a questa pagina</h2>

        <p style={styles.subtitle}>
          Se pensi che si tratti di un errore, contatta l’amministratore del sistema.
        </p>

        <Link to={getHomeLink()} style={styles.btn}>
          Torna alla tua dashboard
        </Link>
      </div>
    </DashboardLayout>
  );
}

const styles = {
  container: {
    background: "#1e1e1e",
    padding: 30,
    borderRadius: 10,
    color: "white",
    textAlign: "center",
    maxWidth: 520,
    margin: "40px auto",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
  },
  title: {
    marginBottom: 12,
    fontSize: "1.6rem",
    fontWeight: "600",
  },
  subtitle: {
    opacity: 0.8,
    marginBottom: 25,
  },
  btn: {
    display: "inline-block",
    padding: "12px 20px",
    background: "#1976d2",
    color: "white",
    borderRadius: 8,
    textDecoration: "none",
    fontWeight: "500",
    transition: "0.2s",
  },
};