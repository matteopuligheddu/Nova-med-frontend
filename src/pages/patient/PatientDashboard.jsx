import { useEffect, useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import Loader from "../../components/Loader";
import { api } from "../../lib/api";
import { useToast } from "../../context/ToastContext";
import { useAuth } from "../../context/AuthContext";  

export default function PatientDashboard() {
  const { showToast } = useToast();
  const { user, loading: authLoading } = useAuth();   

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Aspetta che AuthContext abbia caricato l'utente
    if (authLoading) return;

    // Se non loggato → non fare chiamate
    if (!user) return;

    // Se non è un paziente → non fare chiamate
    if (user.role !== "PATIENT") return;

    api.get("/api/appointments/patient/me")
      .then((res) => res && setAppointments(res))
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
    <DashboardLayout title="Le tue prossime visite">
      <div style={styles.card}>
        {appointments.length === 0 && <p>Nessuna visita programmata.</p>}

        {appointments.length > 0 && (
          <table style={styles.table}>
            <thead>
              <tr>
                <th>Data</th>
                <th>Medico</th>
                <th>Servizio</th>
                <th>Stato</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((v) => (
                <tr key={v.id}>
                  <td>{formatDate(v.date)}</td>
                  <td>{v.doctorName}</td>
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