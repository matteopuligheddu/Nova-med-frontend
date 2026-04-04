import { useEffect, useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import Loader from "../../components/Loader";
import { api } from "../../lib/api";
import { useToast } from "../../context/ToastContext";
import { useAuth } from "../../context/AuthContext";
import ServiceModal from "../../components/ServiceModal";

export default function DoctorServices() {
  const { showToast } = useToast();
  const { user, loading: authLoading } = useAuth();

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingService, setEditingService] = useState(null);

  const loadServices = async () => {
    try {
      const res = await api.get(`/api/service-types/doctor/${user.doctorId}`);
      setServices(res);
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  useEffect(() => {
    if (authLoading) return;
    if (!user) return;
    if (user.role !== "DOCTOR") return;

    loadServices().finally(() => setLoading(false));
  }, [user, authLoading]);

  const createService = async (data) => {
    try {
      await api.post("/api/service-types", {
        ...data,
        doctorId: user.doctorId,
      });

      showToast("Servizio creato", "success");
      setShowCreateModal(false);
      loadServices();
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  const updateService = async (data) => {
    try {
      await api.put(`/api/service-types/${editingService.id}`, {
        ...data,
        doctorId: user.doctorId,
      });

      showToast("Servizio aggiornato", "success");
      setShowEditModal(false);
      loadServices();
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  const deleteService = async (id) => {
    if (!window.confirm("Vuoi eliminare questo servizio?")) return;

    try {
      await api.delete(`/api/service-types/${id}`);
      showToast("Servizio eliminato", "success");
      loadServices();
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  if (loading || authLoading) return <Loader />;

  return (
    <DashboardLayout title="I miei servizi">
      <div style={styles.card}>
        <button style={styles.addBtn} onClick={() => setShowCreateModal(true)}>
          + Aggiungi Servizio
        </button>

        {services.length > 0 ? (
          <table style={styles.table}>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Durata</th>
                <th>Prezzo</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {services.map((s) => (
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
          <p>Nessun servizio registrato.</p>
        )}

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
  addBtn: {
    padding: "8px 12px",
    background: "#1976d2",
    borderRadius: "6px",
    color: "white",
    border: "none",
    cursor: "pointer",
    marginBottom: "15px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    color: "white",
  },
};