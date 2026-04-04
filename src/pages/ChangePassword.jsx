import { useState } from "react";
import { api } from "../lib/api";
import { useToast } from "../context/ToastContext";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import DashboardLayout from "../components/DashboardLayout";

export default function ChangePassword() {
  const { showToast } = useToast();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      showToast("Compila tutti i campi", "error");
      return;
    }

    if (newPassword !== confirmPassword) {
      showToast("Le password non coincidono", "error");
      return;
    }

    setSaving(true);

    try {
      await api.post("/api/auth/change-password", {
        oldPassword,
        newPassword,
      });

      showToast("Password cambiata con successo", "success");

      // Redirect intelligente
      if (user?.role === "ADMIN") navigate("/profile");
      if (user?.role === "DOCTOR") navigate("/profile");
      if (user?.role === "PATIENT") navigate("/profile");

    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <DashboardLayout title="Cambia Password">
      <div style={styles.card}>
        <h2>Cambia Password</h2>

        <div style={styles.group}>
          <label>Password attuale</label>
          <input
            type="password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
          />
        </div>

        <div style={styles.group}>
          <label>Nuova password</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </div>

        <div style={styles.group}>
          <label>Conferma nuova password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <button className="primary-btn" onClick={handleSubmit} disabled={saving}>
          {saving ? "Salvataggio..." : "Cambia Password"}
        </button>
      </div>
    </DashboardLayout>
  );
}

const styles = {
  card: {
    background: "#1e1e1e",
    padding: 30,
    borderRadius: 10,
    color: "white",
    maxWidth: 400,
    margin: "0 auto",
  },
  group: {
    display: "flex",
    flexDirection: "column",
    marginBottom: 12,
  },
};