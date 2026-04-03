import { useState } from "react";
import { api } from "../lib/api";
import { useToast } from "../context/ToastContext";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ChangePassword() {
  const { showToast } = useToast();
  const navigate = useNavigate();
  const { user } = useAuth(); // <-- user, non me!

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      showToast("Compila tutti i campi", "error");
      return;
    }

    if (newPassword !== confirmPassword) {
      showToast("Le password non coincidono", "error");
      return;
    }

    try {
      await api.post("/api/auth/change-password", {
        oldPassword,
        newPassword,
      });

      showToast("Password cambiata con successo", "success");

      // Redirect in base al ruolo
      if (user?.role === "ADMIN") navigate("/admin");
      if (user?.role === "DOCTOR") navigate("/doctor/availability");
      if (user?.role === "PATIENT") navigate("/patient/book");

    } catch (err) {
      showToast(err.message, "error");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2>Cambia Password</h2>

        <div style={styles.group}>
          <label style={styles.label}>Password attuale</label>
          <input
            style={styles.input}
            type="password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
          />
        </div>

        <div style={styles.group}>
          <label style={styles.label}>Nuova password</label>
          <input
            style={styles.input}
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </div>

        <div style={styles.group}>
          <label style={styles.label}>Conferma nuova password</label>
          <input
            style={styles.input}
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <button className="primary-btn" onClick={handleSubmit}>
          Cambia Password
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    background: "#121212",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
  },
  card: {
    background: "#1e1e1e",
    padding: 30,
    borderRadius: 10,
    width: 350,
  },
  group: {
    display: "flex",
    flexDirection: "column",
    marginBottom: 12,
  },
  label: {
    marginBottom: 6,
  },
  input: {
    padding: "10px",
    borderRadius: 6,
    border: "1px solid #444",
    background: "#2a2a2a",
    color: "white",
  },
};