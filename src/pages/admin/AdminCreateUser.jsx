import { useState } from "react";
import DashboardLayout from "../../components/DashboardLayout";
import { api } from "../../lib/api";
import { useToast } from "../../context/ToastContext";
import { useAuth } from "../../context/AuthContext";   
import Loader from "../../components/Loader";           

export default function AdminCreateUser() {
  const { showToast } = useToast();
  const { user, loading: authLoading } = useAuth();  

  const [role, setRole] = useState("PATIENT");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Paziente
  const [phoneNumber, setPhoneNumber] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [gender, setGender] = useState("MALE");

  // Medico
  const [specialization, setSpecialization] = useState("");

  // Blocca tutto finché AuthContext non ha caricato l’utente
  if (authLoading) return <Loader />;

  // Blocca se non loggato
  if (!user) return <Loader />;

  // locca se NON admin
  if (user.role !== "ADMIN") {
    return (
      <DashboardLayout title="Accesso negato">
        <p style={{ color: "white" }}>Solo gli amministratori possono creare utenti.</p>
      </DashboardLayout>
    );
  }

  const handleSubmit = async () => {
    if (!firstName || !lastName || !email) {
      showToast("Compila nome, cognome ed email", "error");
      return;
    }

    if (!password) {
      showToast("La password temporanea è obbligatoria", "error");
      return;
    }

    try {
      if (role === "PATIENT") {
        if (!phoneNumber || !birthDate) {
          showToast("Telefono e data di nascita sono obbligatori", "error");
          return;
        }

        await api.post("/api/admin/patients", {
          firstName,
          lastName,
          email,
          password,
          phoneNumber,
          birthDate,
          gender,
        });
      }

      if (role === "DOCTOR") {
        if (!specialization) {
          showToast("La specializzazione è obbligatoria", "error");
          return;
        }

        await api.post("/api/admin/doctors", {
          firstName,
          lastName,
          email,
          password,
          specialization,
        });
      }

      showToast("Utente creato con successo", "success");

      // Reset
      setFirstName("");
      setLastName("");
      setEmail("");
      setPassword("");
      setPhoneNumber("");
      setBirthDate("");
      setGender("MALE");
      setSpecialization("");

    } catch (err) {
      showToast(err.message, "error");
    }
  };

  return (
    <DashboardLayout title="Crea Utente">
      <div style={styles.card}>

        <div style={styles.group}>
          <label style={styles.label}>Ruolo</label>
          <select
            style={styles.input}
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="PATIENT">Paziente</option>
            <option value="DOCTOR">Medico</option>
          </select>
        </div>

        <div style={styles.group}>
          <label style={styles.label}>Nome</label>
          <input
            style={styles.input}
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>

        <div style={styles.group}>
          <label style={styles.label}>Cognome</label>
          <input
            style={styles.input}
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>

        <div style={styles.group}>
          <label style={styles.label}>Email</label>
          <input
            style={styles.input}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div style={styles.group}>
          <label style={styles.label}>Password temporanea</label>
          <input
            style={styles.input}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {role === "PATIENT" && (
          <>
            <div style={styles.group}>
              <label style={styles.label}>Telefono</label>
              <input
                style={styles.input}
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />
            </div>

            <div style={styles.group}>
              <label style={styles.label}>Data di nascita</label>
              <input
                style={styles.input}
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
              />
            </div>

            <div style={styles.group}>
              <label style={styles.label}>Genere</label>
              <select
                style={styles.input}
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="MALE">Maschio</option>
                <option value="FEMALE">Femmina</option>
                <option value="OTHER">Altro</option>
              </select>
            </div>
          </>
        )}

        {role === "DOCTOR" && (
          <>
            <div style={styles.group}>
              <label style={styles.label}>Specializzazione</label>
              <input
                style={styles.input}
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
              />
            </div>
          </>
        )}

        <button className="primary-btn" onClick={handleSubmit}>
          ➕ Crea Utente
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
    maxWidth: 520,
  },
  group: {
    display: "flex",
    flexDirection: "column",
    marginBottom: 12,
  },
  label: {
    color: "white",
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