import { useEffect, useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import Loader from "../../components/Loader";
import { api } from "../../lib/api";
import { Link } from "react-router-dom";
import { useToast } from "../../context/ToastContext";
import { useAuth } from "../../context/AuthContext";  

export default function DoctorVisitsList() {
  const { showToast } = useToast();
  const { user, loading: authLoading } = useAuth();  

  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Aspetta che AuthContext abbia caricato l'utente
    if (authLoading) return;

    // Se non loggato → non fare nulla
    if (!user) return;

    // Se non è un doctor → non fare nulla
    if (user.role !== "DOCTOR") return;

    api.get("/api/appointments/doctor/me")
      .then(res => res && setVisits(res))
      .catch(err => showToast(err.message, "error"))
      .finally(() => setLoading(false));
  }, [user, authLoading]);

  if (loading || authLoading) return <Loader />;

  const formatDate = (instant) => {
    const d = new Date(instant);
    return (
      d.toLocaleDateString("it-IT") +
      " " +
      d.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" })
    );
  };

  return (
    <DashboardLayout title="Tutte le visite">
      <div style={styles.card}>
        {visits.length === 0 && <p>Nessuna visita trovata.</p>}

        {visits.length > 0 && (
          <table style={styles.table}>
            <thead>
              <tr>
                <th>Data</th>
                <th>Paziente</th>
                <th>Servizio</th>
                <th>Stato</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {visits.map(v => (
                <tr key={v.id}>
                  <td>{formatDate(v.date)}</td>
                  <td>{v.patientName}</td>
                  <td>{v.serviceTypeName}</td>
                  <td>{v.status}</td>
                  <td>
                    <Link to={`/doctor/visits/${v.id}`}>
                      <button className="primary-btn">Apri</button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </DashboardLayout>
  );
}

const styles = {
  card: {
    background: "#1e1e1e",
    padding: 20,
    borderRadius: 10,
    color: "white",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    color: "white",
  },
};