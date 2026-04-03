import { useEffect, useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import Loader from "../../components/Loader";
import { api } from "../../lib/api";
import { useToast } from "../../context/ToastContext";
import { useAuth } from "../../context/AuthContext";  

export default function DoctorDashboard() {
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
      .then(all => {
        if (!all) return;
        const today = new Date().toISOString().substring(0, 10);
        setVisits(all.filter(v => v.date.startsWith(today)));
      })
      .catch(err => showToast(err.message, "error"))
      .finally(() => setLoading(false));
  }, [user, authLoading]);

  if (loading || authLoading) return <Loader />;

  const formatTime = (instant) => {
    const d = new Date(instant);
    return d.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <DashboardLayout title="Visite di oggi">
      <div style={styles.card}>
        {visits.length === 0 && <p>Nessuna visita oggi.</p>}

        {visits.length > 0 && (
          <table style={styles.table}>
            <thead>
              <tr>
                <th>Ora</th>
                <th>Paziente</th>
                <th>Servizio</th>
                <th>Stato</th>
              </tr>
            </thead>
            <tbody>
              {visits.map(v => (
                <tr key={v.id}>
                  <td>{formatTime(v.date)}</td>
                  <td>{v.patientName}</td>
                  <td>{v.serviceTypeName}</td>
                  <td>{v.status}</td>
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