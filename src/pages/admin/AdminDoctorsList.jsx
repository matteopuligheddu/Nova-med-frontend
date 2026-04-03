import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../lib/api";
import { useToast } from "../../context/ToastContext";
import DashboardLayout from "../../components/DashboardLayout";
import Loader from "../../components/Loader";
import { useAuth } from "../../context/AuthContext";

export default function AdminDoctorsList() {
  const { showToast } = useToast();
  const { user, loading: authLoading } = useAuth();

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadDoctors = async () => {
    try {
      const res = await api.get("/api/admin/doctors");
      if (res) setDoctors(res);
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

    loadDoctors();
  }, [user, authLoading]);

  const deleteDoctor = async (doctor) => {
  if (!doctor.user) {
    showToast("Errore: questo medico non ha un utente associato.", "error");
    return;
  }

  if (!window.confirm(
    "Sei sicuro di voler eliminare questo medico?\n" +
    "⚠ ATTENZIONE: verranno eliminati anche tutti i suoi appuntamenti."
  )) return;

  try {
    await api.delete(`/api/admin/users/${doctor.user.id}`);
    showToast("Medico e appuntamenti eliminati", "success");
    loadDoctors();
  } catch (err) {
    showToast(err.message, "error");
  }
};

  if (loading || authLoading) return <Loader />;

  return (
    <DashboardLayout title="Lista Medici">
      <div style={styles.card}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Email</th>
              <th>Specializzazione</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {doctors.map((d) => (
              <tr key={d.id}>
                <td>{d.firstName} {d.lastName}</td>
                <td>{d.user?.email || "—"}</td>
                <td>{d.specialization || "—"}</td>
                <td style={{ display: "flex", gap: "10px" }}>
                  <Link style={styles.btn} to={`/admin/doctors/${d.id}`}>
                    Dettagli
                  </Link>

                  <button
                    className="danger-btn"
                    onClick={() => deleteDoctor(d)}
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