import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { useToast } from "../../context/ToastContext";
import DashboardLayout from "../../components/DashboardLayout";
import Loader from "../../components/Loader";
import { useAuth } from "../../context/AuthContext";

export default function DoctorAvailability() {
  const { showToast } = useToast();
  const { user, loading: authLoading } = useAuth();

  const [loading, setLoading] = useState(true);

  // Form aggiunta
  const [dayOfWeek, setDayOfWeek] = useState("MONDAY");
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("13:00");

  // Lista disponibilità
  const [availability, setAvailability] = useState([]);

  // Modal modifica
  const [editing, setEditing] = useState(null);
  const [editDay, setEditDay] = useState("");
  const [editStart, setEditStart] = useState("");
  const [editEnd, setEditEnd] = useState("");

  const loadAvailability = async () => {
    try {
      const data = await api.get(`/api/availability/doctor/${user.doctorId}`);
      setAvailability(data || []);
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  useEffect(() => {
    if (authLoading) return;
    if (!user) return;
    if (user.role !== "DOCTOR") return;

    loadAvailability().finally(() => setLoading(false));
  }, [user, authLoading]);

  const saveAvailability = async () => {
    if (endTime <= startTime) {
      showToast("L'orario di fine deve essere successivo all'inizio", "error");
      return;
    }

    try {
      await api.post(`/api/availability/doctor/${user.doctorId}`, {
        dayOfWeek,
        startTime,
        endTime
      });

      showToast("Disponibilità salvata", "success");
      loadAvailability();
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  const deleteAvailability = async (id) => {
    if (!window.confirm("Eliminare questa disponibilità?")) return;

    try {
      await api.delete(`/api/availability/${id}`);
      showToast("Disponibilità eliminata", "success");
      loadAvailability();
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  // Apri modal modifica
  const openEditModal = (a) => {
    setEditing(a);
    setEditDay(a.dayOfWeek);
    setEditStart(a.startTime);
    setEditEnd(a.endTime);
  };

  // Salva modifica
  const saveEdit = async () => {
    if (editEnd <= editStart) {
      showToast("L'orario di fine deve essere successivo all'inizio", "error");
      return;
    }

    try {
      await api.put(`/api/availability/${editing.id}`, {
        dayOfWeek: editDay,
        startTime: editStart,
        endTime: editEnd
      });

      showToast("Disponibilità aggiornata", "success");
      setEditing(null);
      loadAvailability();
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  if (loading || authLoading) return <Loader />;

  return (
    <DashboardLayout title="La tua disponibilità">
      {/* FORM AGGIUNTA */}
      <div style={styles.card}>
        <h3>Aggiungi disponibilità</h3>

        <div style={styles.group}>
          <label>Giorno</label>
          <select value={dayOfWeek} onChange={(e) => setDayOfWeek(e.target.value)}>
            <option value="MONDAY">Lunedì</option>
            <option value="TUESDAY">Martedì</option>
            <option value="WEDNESDAY">Mercoledì</option>
            <option value="THURSDAY">Giovedì</option>
            <option value="FRIDAY">Venerdì</option>
            <option value="SATURDAY">Sabato</option>
            <option value="SUNDAY">Domenica</option>
          </select>
        </div>

        <div style={styles.group}>
          <label>Orario inizio</label>
          <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
        </div>

        <div style={styles.group}>
          <label>Orario fine</label>
          <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
        </div>

        <button className="primary-btn" onClick={saveAvailability}>
          ➕ Aggiungi disponibilità
        </button>
      </div>

      {/* LISTA DISPONIBILITÀ */}
      <div style={{ ...styles.card, marginTop: 20 }}>
        <h3>Disponibilità esistenti</h3>

        <table style={styles.table}>
          <thead>
            <tr>
              <th>Giorno</th>
              <th>Inizio</th>
              <th>Fine</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {availability.map((a) => (
              <tr key={a.id}>
                <td>{a.dayOfWeek}</td>
                <td>{a.startTime}</td>
                <td>{a.endTime}</td>
                <td>
                  <button
                    className="secondary-btn"
                    style={{ marginRight: 8 }}
                    onClick={() => openEditModal(a)}
                  >
                    ✏️ Modifica
                  </button>

                  <button className="danger-btn" onClick={() => deleteAvailability(a.id)}>
                    🗑 Elimina
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL MODIFICA */}
      {editing && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h3>Modifica disponibilità</h3>

            <div style={styles.group}>
              <label>Giorno</label>
              <select value={editDay} onChange={(e) => setEditDay(e.target.value)}>
                <option value="MONDAY">Lunedì</option>
                <option value="TUESDAY">Martedì</option>
                <option value="WEDNESDAY">Mercoledì</option>
                <option value="THURSDAY">Giovedì</option>
                <option value="FRIDAY">Venerdì</option>
                <option value="SATURDAY">Sabato</option>
                <option value="SUNDAY">Domenica</option>
              </select>
            </div>

            <div style={styles.group}>
              <label>Orario inizio</label>
              <input
                type="time"
                value={editStart}
                onChange={(e) => setEditStart(e.target.value)}
              />
            </div>

            <div style={styles.group}>
              <label>Orario fine</label>
              <input
                type="time"
                value={editEnd}
                onChange={(e) => setEditEnd(e.target.value)}
              />
            </div>

            <button className="primary-btn" onClick={saveEdit}>
              💾 Salva modifiche
            </button>

            <button
              className="danger-btn"
              style={{ marginTop: 10 }}
              onClick={() => setEditing(null)}
            >
              ❌ Annulla
            </button>
          </div>
        </div>
      )}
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
  group: {
    display: "flex",
    flexDirection: "column",
    marginBottom: 12,
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    color: "white",
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    background: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2000,
  },
  modal: {
    background: "#1e1e1e",
    padding: 20,
    borderRadius: 10,
    width: 300,
    color: "white",
  },
};