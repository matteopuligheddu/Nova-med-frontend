import { useState } from "react";
import { api } from "../lib/api";
import { useToast } from "../context/ToastContext";
import { useNavigate } from "react-router-dom";
import logo from "../assets/Logo NovaMed.png";
import { useAuth } from "../context/AuthContext";


export default function Home() {
  const { showToast } = useToast();
  const navigate = useNavigate();
  const { login } = useAuth();

  // LOGIN
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // REGISTER
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [gender, setGender] = useState("MALE");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");



  const handleLogin = async () => {
  const result = await login(loginEmail, loginPassword);

  if (!result.success) {
    showToast("Credenziali non valide", "error");
    return;
  }

  const me = result.user;
    if (me.mustChangePassword) {
        navigate("/change-password");
        return;
    }

  if (me.role === "ADMIN") navigate("/admin");
  if (me.role === "DOCTOR") navigate("/doctor/availability");
  if (me.role === "PATIENT") navigate("/patient/book");

  showToast("Accesso effettuato", "success");
};


  const handleRegister = async () => {
  if (!firstName || !lastName || !email || !phoneNumber || !birthDate || !password || !confirmPassword) {
    showToast("Compila tutti i campi", "error");
    return;
  }

  if (password !== confirmPassword) {
    showToast("Le password non coincidono", "error");
    return;
  }

  try {
    await api.post("/api/auth/register", {
      firstName,
      lastName,
      email,
      phoneNumber,
      birthDate,
      gender,
      password: password
    });

    showToast("Registrazione completata! Ora puoi accedere", "success");

    // Reset campi
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhoneNumber("");
    setBirthDate("");
    setGender("MALE");
    setPassword("");
    setConfirmPassword("");

  } catch (err) {
    showToast(err.message, "error");
  }
};

  return (
    <div style={styles.page}>
      {/* HERO */}
      <div style={styles.hero}>
        <img src={logo} alt="Logo NovaMed" style={styles.logo} />
        <h1 style={styles.title}>Benvenuto in NovaMed</h1>
        <p style={styles.subtitle}>
          Il portale dedicato alle tue prenotazioni mediche. <br />
          Accedi o registrati per gestire visite, appuntamenti e servizi in totale semplicità.
        </p>
      </div>

      {/* LOGIN + REGISTER */}
      <div style={styles.container}>
        {/* LOGIN */}
        <div style={styles.box}>
          <h2>Accedi</h2>

          <div style={styles.group}>
            <label style={styles.label}>Email</label>
            <input
              style={styles.input}
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
            />
          </div>

          <div style={styles.group}>
            <label style={styles.label}>Password</label>
            <input
              style={styles.input}
              type="password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
            />
          </div>

          <button type="button" className="primary-btn" onClick={handleLogin}>
            Accedi
          </button>
        </div>

        {/* REGISTER */}
        <div style={styles.box}>
          <h2>Registrazione Paziente</h2>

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
            <label style={styles.label}>Sesso</label>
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

          <div style={styles.group}>
            <label style={styles.label}>Password</label>
            <input
              style={styles.input}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div style={styles.group}>
            <label style={styles.label}>Conferma Password</label>
            <input
              style={styles.input}
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>


          <button type="button" className="primary-btn" onClick={handleRegister}>
            Registrati
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    background: "#121212",
    minHeight: "100vh",
    paddingTop: 40,
    color: "white",
  },
  hero: {
    textAlign: "center",
    marginBottom: 40,
  },
  logo: {
    width: 420,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#cccccc",
    maxWidth: 600,
    margin: "0 auto",
    lineHeight: 1.5,
    marginBottom: 30,
  },
  container: {
    display: "flex",
    gap: 40,
    justifyContent: "center",
    padding: 40,
  },
  box: {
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