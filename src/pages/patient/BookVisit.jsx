import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { useToast } from "../../context/ToastContext";
import { useAuth } from "../../context/AuthContext";
import DashboardLayout from "../../components/DashboardLayout";
import Loader from "../../components/Loader";
import BookSlotModal from "./BookSlotModal";

export default function BookVisit() {
  const { showToast } = useToast();
  const { user, loading } = useAuth();

  const [doctorId, setDoctorId] = useState("");
  const [serviceTypeId, setServiceTypeId] = useState("");
  const [date, setDate] = useState("");

  const [slots, setSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const [doctors, setDoctors] = useState([]);
  const [services, setServices] = useState([]);

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTime, setSelectedTime] = useState("");

  // ---------------------------------------------------------
  // LOAD DOCTORS
  // ---------------------------------------------------------
  useEffect(() => {
    if (loading) return;
    if (!user || user.role !== "PATIENT") return;

    api.get("/api/doctors")
      .then((res) => setDoctors(res || []))
      .catch(() => showToast("Errore nel caricamento dei medici", "error"));
  }, [user, loading]);

  // ---------------------------------------------------------
  // LOAD SERVICES FOR SELECTED DOCTOR
  // ---------------------------------------------------------
  useEffect(() => {
    if (!doctorId) {
      setServices([]);
      return;
    }

    api.get(`/api/service-types/doctor/${doctorId}`)
      .then((res) => setServices(res || []))
      .catch(() => showToast("Errore nel caricamento dei servizi", "error"));
  }, [doctorId]);

  // ---------------------------------------------------------
  // LOAD SLOTS
  // ---------------------------------------------------------
  const loadSlots = async () => {
    if (!doctorId || !serviceTypeId || !date) return;

    setLoadingSlots(true);

    try {
      const data = await api.get(
        `/api/appointments/doctor/${doctorId}/service/${serviceTypeId}/calendar/day?date=${date}`
      );

      setSlots(data || []);
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setLoadingSlots(false);
    }
  };

  useEffect(() => {
    if (!user || user.role !== "PATIENT") return;
    loadSlots();
  }, [doctorId, serviceTypeId, date, user]);

  const openModal = (time) => {
    setSelectedTime(time);
    setModalOpen(true);
  };

  return (
    <DashboardLayout title="Prenota una visita">
      <div style={styles.card}>
        <div style={styles.group}>
          <label>Medico</label>
          <select value={doctorId} onChange={(e) => setDoctorId(e.target.value)}>
            <option value="">Seleziona...</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.firstName} {d.lastName} – {d.specialization}
              </option>
            ))}
          </select>
        </div>

        <div style={styles.group}>
          <label>Servizio</label>
          <select
            value={serviceTypeId}
            onChange={(e) => setServiceTypeId(e.target.value)}
          >
            <option value="">Seleziona...</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.durationMinutes} min)
              </option>
            ))}
          </select>
        </div>

        <div style={styles.group}>
          <label>Data</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
      </div>

      {doctorId && serviceTypeId && date && (
        <div style={styles.card}>
          <h3>Slot disponibili</h3>

          {loadingSlots && <Loader />}

          {!loadingSlots && slots.length === 0 && (
            <p>Nessuno slot disponibile per questa data.</p>
          )}

          <div style={styles.slotGrid}>
            {slots.map((s) => (
              <button
                key={s.startTime}
                className={!s.booked ? "primary-btn" : "secondary-btn"}
                disabled={s.booked}
                onClick={() => openModal(s.startTime)}
              >
                {s.startTime?.slice(0, 5)}
              </button>
            ))}
          </div>
        </div>
      )}

      <BookSlotModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        doctorId={doctorId}
        serviceTypeId={serviceTypeId}
        date={date}
        time={selectedTime}
        onBooked={loadSlots}
      />
    </DashboardLayout>
  );
}

const styles = {
  card: {
    background: "#1e1e1e",
    padding: 20,
    borderRadius: 10,
    color: "white",
    marginBottom: 20,
  },
  group: {
    display: "flex",
    flexDirection: "column",
    marginBottom: 12,
  },
  slotGrid: {
    display: "flex",
    gap: 10,
    flexWrap: "wrap",
    marginTop: 10,
  },
};