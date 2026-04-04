import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { useAuth } from "../../context/AuthContext";
import DashboardLayout from "../../components/DashboardLayout";
import Loader from "../../components/Loader";
import { useToast } from "../../context/ToastContext";

export default function PatientAppointments() {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Stato per la modifica
  const [editing, setEditing] = useState(null);
  const [slots, setSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  // ---------------------------------------------------------
  // LOAD APPOINTMENTS
  // ---------------------------------------------------------
  const loadAppointments = async () => {
    try {
      const data = await api.get("/api/appointments/patient/me");
      setAppointments(data || []);
    } catch (err) {
      showToast("Errore nel caricamento delle visite", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.patientId) loadAppointments();
  }, [user]);

  // ---------------------------------------------------------
  // CANCEL
  // ---------------------------------------------------------
  const cancelAppointment = async (id) => {
    try {
      await api.patch(`/api/appointments/${id}/cancel`);
      showToast("Visita cancellata", "success");
      loadAppointments();
    } catch (err) {
      showToast("Errore nella cancellazione", "error");
    }
  };

  // ---------------------------------------------------------
  // LOAD SLOTS
  // ---------------------------------------------------------
  const loadSlots = async (doctorId, date, serviceTypeId) => {
  if (!doctorId || !date || !serviceTypeId) return;

  try {
    setLoadingSlots(true);
    const data = await api.get(
      `/api/doctors/${doctorId}/slots?date=${date}&serviceTypeId=${serviceTypeId}`
    );
    setSlots(data || []);
  } catch (err) {
    showToast("Errore nel caricamento degli slot", "error");
  } finally {
    setLoadingSlots(false);
  }
};

  // ---------------------------------------------------------
  // START EDIT
  // ---------------------------------------------------------
  const startEdit = (appointment) => {
  const isoDate = appointment.date.split("T")[0];

  setEditing({
    id: appointment.id,
    doctorId: appointment.doctor?.id,
    serviceTypeId: appointment.serviceType?.id,
    date: isoDate,
    time: appointment.timeFormatted || "",
  });

  loadSlots(
    appointment.doctor?.id,
    isoDate,
    appointment.serviceType?.id
  );
};

  // ---------------------------------------------------------
  // SAVE EDIT
  // ---------------------------------------------------------
  const saveEdit = async () => {
    try {
      await api.put(`/api/appointments/${editing.id}`, {
        doctorId: editing.doctorId,
        serviceTypeId: editing.serviceTypeId,
        date: editing.date,
        time: editing.time,
      });

      showToast("Visita modificata", "success");
      setEditing(null);
      loadAppointments();
    } catch (err) {
      showToast("Errore nella modifica", "error");
    }
  };

  return (
    <DashboardLayout title="Le mie visite">
      {loading && <Loader />}

      {!loading && appointments.length === 0 && (
        <p>Non hai visite prenotate.</p>
      )}

      {!loading && appointments.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
          {appointments.map((a) => (
            <div key={a.id} style={styles.card}>
              <div>
                <strong>{a.serviceType?.name || "Servizio non disponibile"}</strong>
                <br />
                {a.doctor
                  ? `${a.doctor.firstName} ${a.doctor.lastName}`
                  : "Medico non disponibile"}
                <br />
                {(a.dateFormatted || a.date) +
                  (a.timeFormatted ? " – " + a.timeFormatted : "")}
                <br />
                Stato: {a.status}
              </div>

              <div style={{ display: "flex", gap: 10 }}>
                {a.status === "BOOKED" && (
                  <button
                    className="primary-btn"
                    onClick={() => startEdit(a)}
                  >
                    Modifica
                  </button>
                )}

                {a.status === "BOOKED" && (
                  <button
                    className="danger-btn"
                    onClick={() => cancelAppointment(a.id)}
                  >
                    Cancella
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ---------------------------------------------------------
         MODAL DI MODIFICA
      --------------------------------------------------------- */}
      {editing && (
        <div style={styles.modal}>
          <div style={styles.modalContent}>
            <h3>Modifica appuntamento</h3>

            <label>Data</label>
            <input
              type="date"
              value={editing.date}
              onChange={(e) => {
                const newDate = e.target.value;
                setEditing({ ...editing, date: newDate });
                loadSlots(editing.doctorId, newDate, editing.serviceTypeId);
              }}
            />

            <label>Orario disponibile</label>

           {loadingSlots && <p>Caricamento slot...</p>}

            {!loadingSlots && slots.length === 0 && (
            <p>Nessuno slot disponibile per questa data.</p>
            )}

            {!loadingSlots && slots.length > 0 && (
            <select
                value={editing.time}
                onChange={(e) =>
                setEditing({ ...editing, time: e.target.value })
                }
            >
                <option value="">Seleziona un orario</option>
                {slots.map((slot) => (
                <option key={slot.time} value={slot.time}>
                    {slot.time}
                </option>
                ))}
            </select>
            )}

            <div style={{ display: "flex", gap: 10, marginTop: 15 }}>
              <button className="primary-btn" onClick={saveEdit}>
                Salva
              </button>
              <button className="danger-btn" onClick={() => setEditing(null)}>
                Annulla
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

const styles = {
  card: {
    background: "#1e1e1e",
    padding: 15,
    borderRadius: 10,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  modal: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    background: "rgba(0,0,0,0.7)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  modalContent: {
    background: "#222",
    padding: 20,
    borderRadius: 10,
    width: 300,
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
};