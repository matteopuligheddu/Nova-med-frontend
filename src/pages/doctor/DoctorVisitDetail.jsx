import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DashboardLayout from "../../components/DashboardLayout";
import Loader from "../../components/Loader";
import { api } from "../../lib/api";
import { useToast } from "../../context/ToastContext";
import { useAuth } from "../../context/AuthContext";   

export default function DoctorVisitDetail() {
  const { id } = useParams();
  const { showToast } = useToast();
  const { user, loading: authLoading } = useAuth();   

  const [visit, setVisit] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notes, setNotes] = useState("");

  const loadVisit = async () => {
    const v = await api.get(`/api/appointments/${id}`);
    if (!v) return;
    setVisit(v);
    setNotes(v.notes || "");
  };

  useEffect(() => {
    // Aspetta che AuthContext abbia caricato l'utente
    if (authLoading) return;

    // Se non loggato → non fare nulla
    if (!user) return;

    // Se non è un doctor → non fare nulla
    if (user.role !== "DOCTOR") return;

    loadVisit()
      .catch(err => showToast(err.message, "error"))
      .finally(() => setLoading(false));
  }, [user, authLoading, id]);

  if (loading || authLoading) return <Loader />;

  if (!visit)
    return (
      <DashboardLayout title="Dettagli Visita">
        <p>Visita non trovata.</p>
      </DashboardLayout>
    );

  const updateStatus = async (status) => {
    try {
      await api.put(`/api/appointments/${id}/status?status=${status}`);
      await loadVisit();
      showToast("Stato aggiornato", "success");
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  const saveNotes = async () => {
    try {
      await api.put(`/api/appointments/${id}/notes`, { notes });
      await loadVisit();
      showToast("Note salvate", "success");
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  const formatDate = (instant) => {
    const d = new Date(instant);
    return (
      d.toLocaleDateString("it-IT") +
      " " +
      d.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" })
    );
  };

  return (
    <DashboardLayout title={`Visita #${visit.id}`}>
      <div style={styles.card}>
        <p><strong>Data:</strong> {formatDate(visit.date)}</p>
        <p><strong>Paziente:</strong> {visit.patientName}</p>
        <p><strong>Servizio:</strong> {visit.serviceTypeName}</p>
        <p><strong>Stato:</strong> {visit.status}</p>

        <hr />

        <h3>Azioni</h3>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={() => updateStatus("ACCEPTED")} className="primary-btn">Accetta</button>
          <button onClick={() => updateStatus("REJECTED")} className="danger-btn">Rifiuta</button>
          <button onClick={() => updateStatus("COMPLETED")} className="primary-btn">Completa</button>
        </div>

        <hr />

        <h3>Note</h3>
        <textarea
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          style={styles.textarea}
        />

        <button onClick={saveNotes} className="primary-btn" style={{ marginTop: 10 }}>
          Salva note
        </button>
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
    maxWidth: 600,
  },
  textarea: {
    width: "100%",
    padding: 10,
    borderRadius: 6,
    background: "#2a2a2a",
    color: "white",
    border: "1px solid #444",
  },
};