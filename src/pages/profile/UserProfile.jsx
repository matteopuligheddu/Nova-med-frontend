import { useEffect, useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import { api } from "../../lib/api";
import { useToast } from "../../context/ToastContext";
import Loader from "../../components/Loader";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function UserProfile() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    birthDate: "",        // solo paziente
    specialization: "",   // solo medico
  });

  const isPatient = user?.role === "PATIENT";
  const isDoctor = user?.role === "DOCTOR";

  const loadProfile = async () => {
    try {
      const endpoint = isPatient
        ? "/api/patients/me"
        : "/api/doctors/me";

      const data = await api.get(endpoint);

      setForm({
        firstName: data.firstName || "",
        lastName: data.lastName || "",
        phone: data.phone || "",
        birthDate: data.birthDate || "",
        specialization: data.specialization || "",
      });

    } catch (err) {
      showToast("Errore nel caricamento del profilo", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) loadProfile();
  }, [user]);

  const saveProfile = async () => {
    setSaving(true);

    try {
      const endpoint = isPatient
        ? "/api/patients/me"
        : "/api/doctors/me";

      const payload = {
        firstName: form.firstName,
        lastName: form.lastName,
        phone: form.phone,
      };

      if (isPatient) payload.birthDate = form.birthDate;
      if (isDoctor) payload.specialization = form.specialization;

      await api.put(endpoint, payload);

      showToast("Profilo aggiornato", "success");

    } catch (err) {
      showToast("Errore nel salvataggio", "error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <DashboardLayout title="Profilo Utente">
      <div style={styles.card}>
        <h3>Le tue informazioni</h3>

        <div style={styles.group}>
          <label>Nome</label>
          <input
            type="text"
            value={form.firstName}
            onChange={(e) => setForm({ ...form, firstName: e.target.value })}
          />
        </div>

        <div style={styles.group}>
          <label>Cognome</label>
          <input
            type="text"
            value={form.lastName}
            onChange={(e) => setForm({ ...form, lastName: e.target.value })}
          />
        </div>

        <div style={styles.group}>
          <label>Telefono</label>
          <input
            type="text"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
        </div>

        {isPatient && (
          <div style={styles.group}>
            <label>Data di nascita</label>
            <input
              type="date"
              value={form.birthDate}
              onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
            />
          </div>
        )}

        {isDoctor && (
          <div style={styles.group}>
            <label>Specializzazione</label>
            <input
              type="text"
              value={form.specialization}
              onChange={(e) =>
                setForm({ ...form, specialization: e.target.value })
              }
            />
          </div>
        )}

        <button className="primary-btn" onClick={saveProfile} disabled={saving}>
          {saving ? "Salvataggio..." : "Salva modifiche"}
        </button>

        <button
          className="secondary-btn"
          style={{ marginTop: 10 }}
          onClick={() => navigate("/change-password")}
        >
          Cambia password
        </button>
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
    maxWidth: 500,
    margin: "0 auto",
  },
  group: {
    display: "flex",
    flexDirection: "column",
    marginBottom: 12,
  },
};