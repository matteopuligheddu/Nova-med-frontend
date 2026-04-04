import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../../lib/api";
import { useToast } from "../../context/ToastContext";
import DashboardLayout from "../../components/DashboardLayout";
import Loader from "../../components/Loader";
import { useAuth } from "../../context/AuthContext";
import ServiceModal from "../../components/ServiceModal";

export default function AdminDoctorDetail() {
  const { doctorId } = useParams();
  const { showToast } = useToast();
  const { user, loading: authLoading } = useAuth();

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingService, setEditingService] = useState(null);

  // ---------------------------------------------------------
  // Ricarica medico
  // ---------------------------------------------------------
  const refreshDoctor = async () => {
    try {
      const res = await api.get(`/api/admin/doctors/${doctorId}`);
      setDoctor(res);
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  // ---------------------------------------------------------
  // CREATE
  // ---------------------------------------------------------
  const createService = async (data) => {
  try {
    await api.post("/api/service-types", {
      ...data,
      doctorId: doctor.id,
    });

    showToast("Servizio creato", "success");
    setShowCreateModal(false);

    await refreshDoctor(); // <-- FIX
  } catch (err) {
    showToast(err.message, "error");
  }
};


  // ---------------------------------------------------------
  // UPDATE
  // ---------------------------------------------------------
  const updateService = async (data) => {
  try {
    await api.put(`/api/service-types/${editingService.id}`, {
      ...data,
      doctorId: doctor.id,
    });

    showToast("Servizio aggiornato", "success");
    setShowEditModal(false);

    await refreshDoctor(); // <-- FIX
  } catch (err) {
    showToast(err.message, "error");
  }
};


  // ---------------------------------------------------------
  // DELETE
  // ---------------------------------------------------------
  const deleteService = async (id) => {
  if (!window.confirm("Vuoi eliminare questo servizio?")) return;

  try {
    await api.delete(`/api/service-types/${id}`);
    showToast("Servizio eliminato", "success");

    await refreshDoctor(); // <-- FIX
  } catch (err) {
    showToast(err.message, "error");
  }
};


  // ---------------------------------------------------------
  // LOAD DOCTOR
  // ---------------------------------------------------------
  useEffect(() => {
    if (authLoading) return;
    if (!user) return;
    if (user.role !== "admin" && user.role !== "ADMIN") return;

    api
      .get(`/api/admin/doctors/${doctorId}`)
      .then((res) => res && setDoctor(res))
      .catch((err) => showToast(err.message, "error"))
      .finally(() => setLoading(false));
  }, [user, authLoading, doctorId]);

  if (loading || authLoading) return <Loader />;

  return (
    <DashboardLayout title="Dettagli Medico">
      <div style={styles.card}>
        <p>
          <strong>Nome:</strong> {doctor.firstName} {doctor.lastName}
        </p>
        <p>
          <strong>Email:</strong> {doctor.user?.email || "—"}
        </p>
        <p>
          <strong>Specializzazione:</strong> {doctor.specialization || "—"}
        </p>
        <p>
          <strong>Appuntamenti totali:</strong> {doctor.appointmentsCount}
        </p>

        {/* ---------------------------------------------------------
            SERVIZI
        --------------------------------------------------------- */}
        <h3>Servizi offerti</h3>

        <button style={styles.addBtn} onClick={() => setShowCreateModal(true)}>
          + Aggiungi Servizio
        </button>

        {doctor.serviceTypes?.length > 0 ? (
          <table style={styles.serviceTable}>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Durata</th>
                <th>Prezzo</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {doctor.serviceTypes.map((s) => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{s.durationMinutes} min</td>
                  <td>{s.price}€</td>
                  <td style={{ display: "flex", gap: "10px" }}>
                    <button
                      className="primary-btn"
                      onClick={() => {
                        setEditingService(s);
                        setShowEditModal(true);
                      }}
                    >
                      ✏ Modifica
                    </button>

                    <button
                      className="danger-btn"
                      onClick={() => deleteService(s.id)}
                    >
                      🗑 Elimina
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>Nessun servizio registrato</p>
        )}

        {/* ---------------------------------------------------------
            MODALI
        --------------------------------------------------------- */}
        {showCreateModal && (
          <ServiceModal
            title="Aggiungi Servizio"
            onClose={() => setShowCreateModal(false)}
            onSubmit={createService}
          />
        )}

        {showEditModal && editingService && (
          <ServiceModal
            title="Modifica Servizio"
            initialData={editingService}
            onClose={() => setShowEditModal(false)}
            onSubmit={updateService}
          />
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
  addBtn: {
    padding: "8px 12px",
    background: "#1976d2",
    borderRadius: "6px",
    color: "white",
    border: "none",
    cursor: "pointer",
    marginBottom: "15px",
  },
  serviceTable: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "10px",
    color: "white",
  },
  back: {
    marginTop: "20px",
    display: "inline-block",
    color: "#1976d2",
    textDecoration: "none",
  },
};