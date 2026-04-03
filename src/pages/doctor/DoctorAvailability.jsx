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

  const [dayOfWeek, setDayOfWeek] = useState("MONDAY");
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("13:00");
  const [slotMinutes, setSlotMinutes] = useState(20);

  const [availability, setAvailability] = useState([]);

  const loadAvailability = async () => {
    try {
      const data = await api.get(`/api/availability/doctor/${user.doctorId}`);
      setAvailability(data || []);
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  useEffect(() => {
    // Aspetta che AuthContext abbia caricato l'utente
    if (authLoading) return;

    // Se non loggato → non fare nulla
    if (!user) return;

    // Se non è un doctor → non fare nulla
    if (user.role !== "DOCTOR") return;

    loadAvailability().finally(() => setLoading(false));
  }, [user, authLoading]);

  const saveAvailability = async () => {
    if (endTime <= startTime) {
      showToast("L'orario di fine deve essere successivo all'inizio", "error");
      return;
    }

    if (slotMinutes < 5) {
      showToast("La durata minima è 5 minuti", "error");
      return;
    }

    try {
      await api.post(`/api/availability/doctor/${user.doctorId}`, {
        dayOfWeek,
        startTime,
        endTime,
        slotMinutes,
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
      await api.delete(`/api/availability/${Id}`);
      showToast("Disponibilità eliminata", "success");
      loadAvailability();
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  if (loading || authLoading) return <Loader />;

  return (
    <DashboardLayout title="La tua disponibilità">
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

        <div style={styles.group}>
          <label>Durata slot (minuti)</label>
          <input
            type="number"
            value={slotMinutes}
            onChange={(e) => setSlotMinutes(Number(e.target.value))}
          />
        </div>

        <button className="primary-btn" onClick={saveAvailability}>
          ➕ Aggiungi disponibilità
        </button>
      </div>

      <div style={{ ...styles.card, marginTop: 20 }}>
        <h3>Disponibilità esistenti</h3>

        <table style={styles.table}>
          <thead>
            <tr>
              <th>Giorno</th>
              <th>Inizio</th>
              <th>Fine</th>
              <th>Slot</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {availability.map((a) => (
              <tr key={a.id}>
                <td>{a.dayOfWeek}</td>
                <td>{a.startTime}</td>
                <td>{a.endTime}</td>
                <td>{a.slotMinutes} min</td>
                <td>
                  <button className="danger-btn" onClick={() => deleteAvailability(a.id)}>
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
};