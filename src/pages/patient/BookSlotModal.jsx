import { useState } from "react";
import { api } from "../../lib/api";
import { useToast } from "../../context/ToastContext";
import { useAuth } from "../../context/AuthContext";  

export default function BookSlotModal({
  open,
  onClose,
  doctorId,
  serviceTypeId,
  date,
  time,
  onBooked,
}) {
  const { showToast } = useToast();
  const { user } = useAuth();   
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  
  if (!user || user.role !== "PATIENT") {
    return (
      <div style={styles.overlay}>
        <div style={styles.modal}>
          <p>Solo i pazienti possono prenotare una visita.</p>
          <div style={styles.actions}>
            <button className="primary-btn" onClick={onClose}>Chiudi</button>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = async () => {
    setLoading(true);

    try {
      await api.post("/api/appointments", {
        doctorId,
        serviceTypeId,
        date,
        time,
      });

      showToast("Appuntamento prenotato con successo", "success");
      onBooked();
      onClose();
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h2>Prenota appuntamento</h2>

        <p>
          <strong>Data:</strong> {date}<br />
          <strong>Ora:</strong> {time}
        </p>

        <div style={styles.actions}>
          <button className="secondary-btn" onClick={onClose}>
            Annulla
          </button>
          <button className="primary-btn" onClick={handleSubmit} disabled={loading}>
            {loading ? "Attendere..." : "Conferma"}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
  },
  modal: {
    background: "#1e1e1e",
    padding: 20,
    borderRadius: 10,
    width: "100%",
    maxWidth: 420,
    color: "white",
  },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 20,
  },
};