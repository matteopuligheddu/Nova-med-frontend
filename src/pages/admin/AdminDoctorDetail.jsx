import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../../lib/api";
import { useToast } from "../../context/ToastContext";
import DashboardLayout from "../../components/DashboardLayout";
import Loader from "../../components/Loader";
import { useAuth } from "../../context/AuthContext";   

export default function AdminDoctorDetail() {
  const { doctorId } = useParams();
  const { showToast } = useToast();
  const { user, loading: authLoading } = useAuth();   

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Aspetta che AuthContext abbia caricato l'utente
    if (authLoading) return;

    // Se non loggato → non fare chiamate
    if (!user) return;

    // Se non è admin → non fare chiamate
    if (user.role !== "ADMIN") return;

    api.get(`/api/admin/doctors/${doctorId}`)
      .then((res) => res && setDoctor(res))
      .catch((err) => showToast(err.message, "error"))
      .finally(() => setLoading(false));
  }, [user, authLoading, doctorId]);

  if (loading || authLoading) return <Loader />;

  return (
    <DashboardLayout title="Dettagli Medico">
      <div style={styles.card}>
        <p><strong>Nome:</strong> {doctor.firstName} {doctor.lastName}</p>
        <p><strong>Email:</strong> {doctor.email || "—"}</p>
        <p><strong>Ruolo:</strong> {doctor.role || "—"}</p>
        <p><strong>Specializzazione:</strong> {doctor.specialization || "—"}</p>
        <p><strong>Appuntamenti totali:</strong> {doctor.appointmentsCount}</p>

        <h3>Servizi offerti</h3>
          {doctor.serviceTypes?.length > 0 ? (
        <ul>
          {doctor.serviceTypes.map((s) => (
        <li key={s.id}>
          {s.name} – {s.durationMinutes} min – {s.price}€
        </li>
      ))}
        </ul>
  ) : (
        <p>Nessun servizio registrato</p>
  )}

  <Link to="/admin/doctors" style={styles.back}>
    ← Torna alla lista
  </Link>
</div>
    </DashboardLayout>
  );
}

const styles = {
  card: {
    background: "#1e1e1e",
    padding: "20px",
    borderRadius: "10px",
    color: "white",
  },
  back: {
    marginTop: "20px",
    display: "inline-block",
    color: "#1976d2",
    textDecoration: "none",
  },
};