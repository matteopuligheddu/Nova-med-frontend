import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../lib/api";
import { useToast } from "../../context/ToastContext";
import DashboardLayout from "../../components/DashboardLayout";
import Loader from "../../components/Loader";
import { useAuth } from "../../context/AuthContext";

export default function AdminPatientsList() {
  const { showToast } = useToast();
  const { user, loading: authLoading } = useAuth();

  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadPatients = async () => {
    try {
      const res = await api.get("/api/admin/patients");
      if (res) setPatients(res);
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authLoading) return;
    if (!user) return;
    if (user.role !== "ADMIN") return;

    loadPatients();
  }, [user, authLoading]);

  const deletePatient = async (patient) => {
  if (!patient.user) {
    showToast("Errore: questo paziente non ha un utente associato.", "error");
    return;
  }

  if (!window.confirm(
  "Sei sicuro di voler eliminare questo paziente?\n" +
  "⚠ ATTENZIONE: verranno eliminati anche tutti i suoi appuntamenti."
)) return;


  try {
    await api.delete(`/api/admin/users/${patient.user.id}`);
    showToast("Paziente eliminato", "success");
    loadPatients();
  } catch (err) {
    showToast(err.message, "error");
  }
};

  if (loading || authLoading) return <Loader />;

  return (
    <DashboardLayout title="Lista Pazienti">
      <div style={styles.card}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Email</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {patients.map((p) => (
              <tr key={p.id}>
                <td>{p.firstName} {p.lastName}</td>
                <td>{p.user?.email || "—"}</td>
                <td style={{ display: "flex", gap: "10px" }}>
                  <Link style={styles.btn} to={`/admin/patients/${p.id}`}>
                    Dettagli
                  </Link>

                  <button
                    className="danger-btn"
                    onClick={() => deletePatient(p)}
                  >
                    🗑 Elimina
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}

const styles = {
  card: {
    background: "#1e1e1e",
    padding: "20px",
    borderRadius: "10px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    color: "white",
  },
  btn: {
    padding: "6px 12px",
    background: "#1976d2",
    borderRadius: "6px",
    color: "white",
    textDecoration: "none",
  },
};