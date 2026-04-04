import { useEffect, useState } from "react";
import { api } from "../../../lib/api";
import { useAuth } from "../../../context/AuthContext";
import { useToast } from "../../../context/ToastContext";
import Loader from "../../../components/Loader";

export default function DayView({ initialDate }) {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [date, setDate] = useState(
    () => initialDate || new Date().toISOString().slice(0, 10)
  );

  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);

  const [serviceTypeId, setServiceTypeId] = useState(null);
  const [services, setServices] = useState([]);

  // Carica i servizi del medico
  const loadServices = async () => {
    const res = await api.get(`/api/service-types/doctor/${user.doctorId}`);
    if (!res) return;

    setServices(res);

    // Seleziona automaticamente il primo servizio
    if (res.length > 0) {
      setServiceTypeId(res[0].id);
    }
  };

  // Carica gli slot del giorno
  const loadSlots = async () => {
    if (!serviceTypeId) return;

    const res = await api.get(
  `/api/calendar/doctor/${user.doctorId}/service/${serviceTypeId}/daily?date=${date}`
);

    if (!res) return;
    setSlots(res);
  };

  useEffect(() => {
    loadServices().catch(err => showToast(err.message, "error"));
  }, []);

  useEffect(() => {
    if (!serviceTypeId) return;

    setLoading(true);
    loadSlots()
      .catch(err => showToast(err.message, "error"))
      .finally(() => setLoading(false));
  }, [serviceTypeId, date]);

  if (loading) return <Loader />;

  return (
    <div style={styles.card}>
      <h3>Calendario giornaliero</h3>

      {/* Selettore data */}
      <div style={styles.row}>
        <label>Data:</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={styles.input}
        />
      </div>

      {/* Selettore servizio */}
      <div style={styles.row}>
        <label>Servizio:</label>
        <select
          value={serviceTypeId}
          onChange={(e) => setServiceTypeId(e.target.value)}
          style={styles.input}
        >
          {services.map(s => (
            <option key={s.id} value={s.id}>
              {s.name} ({s.durationMinutes} min)
            </option>
          ))}
        </select>
      </div>

      <hr />

      <h4>Slot del giorno</h4>

      {slots.length === 0 && <p>Nessuno slot disponibile.</p>}

      <div style={styles.slotList}>
        {slots.map((slot, i) => (
          <div
            key={i}
            style={{
              ...styles.slot,
              background: slot.booked ? "#ff5252" : "#4caf50",
            }}
            onClick={() => {
              if (slot.booked) {
                window.location.href = `/doctor/visits/${slot.appointmentId}`;
              }
            }}
          >
            <strong>{slot.startTime}</strong>
            {" - "}
            {slot.endTime}

            {slot.booked && (
              <div style={{ fontSize: 12 }}>
                Prenotato da: {slot.patientName}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "#1e1e1e",
    padding: 20,
    borderRadius: 10,
    color: "white",
  },
  row: {
    display: "flex",
    gap: 10,
    marginBottom: 10,
    alignItems: "center",
  },
  input: {
    padding: 8,
    borderRadius: 6,
    border: "1px solid #444",
    background: "#2a2a2a",
    color: "white",
  },
  slotList: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  slot: {
    padding: 10,
    borderRadius: 6,
    cursor: "pointer",
  },
};