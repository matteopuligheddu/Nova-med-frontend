import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import DashboardLayout from "../components/DashboardLayout";
import Loader from "../components/Loader";
import { useToast } from "../context/ToastContext";
import { api } from "../lib/api";

import "../styles/layout.css";
import "../styles/card.css";
import "../styles/form.css";

export default function ProfilePage() {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [profile, setProfile] = useState(null);
  const [saving, setSaving] = useState(false);

  // Carica il profilo corretto
  useEffect(() => {
    if (!user) return;

    const loadProfile = async () => {
      try {
        let data;

        if (user.role === "PATIENT") {
          data = await api.get("/api/patients/me");
        } else if (user.role === "DOCTOR") {
          data = await api.get("/api/doctors/me");
        }

        setProfile({
          firstName: data.firstName,
          lastName: data.lastName,
          phoneNumber: data.phoneNumber || "",
          specialization: data.specialization || "",
          email: data.user.email,
        });

      } catch (err) {
        showToast(err.message, "error");
      }
    };

    loadProfile();
  }, [user]);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const saveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (user.role === "PATIENT") {
        await api.put("/api/patients/me", {
          firstName: profile.firstName,
          lastName: profile.lastName,
          phoneNumber: profile.phoneNumber,
        });
      }

      if (user.role === "DOCTOR") {
        await api.put("/api/doctors/me", {
          firstName: profile.firstName,
          lastName: profile.lastName,
          specialization: profile.specialization,
        });
      }

      showToast("Profilo aggiornato con successo!", "success");

    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setSaving(false);
    }
  };

  if (!profile) return <Loader />;

  return (
    <DashboardLayout title="Profilo Utente">
      <div className="page">

        <div className="card" style={{ maxWidth: "500px" }}>
          <h1 className="page-title">Informazioni personali</h1>

          <form onSubmit={saveProfile}>
            <div className="input-group">
              <label>Nome</label>
              <input
                name="firstName"
                value={profile.firstName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label>Cognome</label>
              <input
                name="lastName"
                value={profile.lastName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-group">
              <label>Email</label>
              <input value={profile.email} disabled />
            </div>

            {user.role === "PATIENT" && (
              <div className="input-group">
                <label>Telefono</label>
                <input
                  name="phoneNumber"
                  value={profile.phoneNumber}
                  onChange={handleChange}
                />
              </div>
            )}

            {user.role === "DOCTOR" && (
              <div className="input-group">
                <label>Specializzazione</label>
                <input
                  name="specialization"
                  value={profile.specialization}
                  onChange={handleChange}
                />
              </div>
            )}

            <button disabled={saving}>
              {saving ? "Salvataggio..." : "Salva modifiche"}
            </button>
          </form>
        </div>

      </div>
    </DashboardLayout>
  );
}