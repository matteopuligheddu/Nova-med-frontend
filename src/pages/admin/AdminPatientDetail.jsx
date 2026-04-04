import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../../lib/api";
import { useToast } from "../../context/ToastContext";
import DashboardLayout from "../../components/DashboardLayout";
import Loader from "../../components/Loader";
import { useAuth } from "../../context/AuthContext";

export default function AdminPatientDetail() {
  const { patientId } = useParams();
  const { showToast } = useToast();
  const { user, loading: authLoading } = useAuth();

  const [patient, setPatient] = useState(null);
  const [doctor, setDoctor] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  
  const cancelAppointment = async (id) => {
    try {
      await api.delete(`/api/admin/appointments/${id}`);
      showToast("Appuntamento cancellato", "success");

      // Ricarica appuntamenti
      const appts = await api.get(`/api/appointments/patient/${patientId}`);
      setAppointments(appts);
    } catch (err) {
      showToast("Errore nella cancellazione", "error");
    }
  };

  useEffect(() => {
    if (authLoading) return;
    if (!user) return;
    if (user.role !== "ADMIN") return;

    const loadData = async () => {
      try {
        // 1) Carica il paziente
        const p = await api.get(`/api/admin/patients/${patientId}`);
        setPatient(p);

        // 2) Carica il medico associato (se esiste)
        if (p.doctorId) {
          const d = await api.get(`/api/admin/doctors/${p.doctorId}`);
          setDoctor(d);
        }

        // 3) Carica gli appuntamenti del paziente
        const appts = await api.get(`/api/appointments/patient/${patientId}`);
        setAppointments(appts || []);
      } catch (err) {
        showToast("Errore nel caricamento dei dati del paziente", "error");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [user, authLoading, patientId]);

  if (loading || authLoading) return <Loader />;

  return (
    <DashboardLayout title="Dettagli Paziente">
      <div style={styles.card}>
        <h2>{patient.firstName} {patient.lastName}</h2>

        <p><strong>Email:</strong> {patient.user?.email || "—"}</p>

        <h3>Medico associato</h3>
        {doctor ? (
          <p>
            {doctor.firstName} {doctor.lastName} – {doctor.specialization}
          </p>
        ) : (
          <p>Nessun medico associato</p>
        )}

        <h3>Appuntamenti</h3>
        {appointments.length > 0 ? (
          <ul>
            {appointments.map((a) => {
              const date = new Date(a.date).toLocaleString("it-IT", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              });

              return (
                <li key={a.id} style={{ marginBottom: "8px" }}>
                  {a.serviceType?.name || "Servizio"} – {date} – {a.status}

                  <button
                    onClick={() => cancelAppointment(a.id)}
                    style={{
                      marginLeft: "10px",
                      background: "#b71c1c",
                      color: "white",
                      border: "none",
                      padding: "4px 8px",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Cancella
                  </button>
                </li>
              );
            })}
          </ul>
        ) : (
          <p>Nessun appuntamento registrato</p>
        )}

        <Link to="/admin/patients" style={styles.back}>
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