import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";

export default function ProtectedRoute({
  children,
  adminOnly = false,
  doctorOnly = false,
  patientOnly = false,
}) {
  const { user, loading } = useAuth();

  // 1) Attendi caricamento /api/auth/me
  if (loading) return <Loader />;

  // 2) Non autenticato → torna al login
  if (!user) return <Navigate to="/" replace />;

  // 3) Utente senza ruolo (caso raro ma possibile)
  if (!user.role) return <Loader />;

  // 4) Controllo ruolo
  if (adminOnly && user.role !== "ADMIN") {
    return <Navigate to="/unauthorized" replace />;
  }

  if (doctorOnly && user.role !== "DOCTOR") {
    return <Navigate to="/unauthorized" replace />;
  }

  if (patientOnly && user.role !== "PATIENT") {
    return <Navigate to="/unauthorized" replace />;
  }

  // 5) Accesso consentito
  return children;
}