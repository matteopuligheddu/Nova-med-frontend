import { Link } from "react-router-dom";
import DashboardLayout from "../../components/DashboardLayout";

export default function AdminDashboard() {
  const cards = [
    {
      icon: "🧑‍🤝‍🧑",
      title: "Pazienti",
      desc: "Gestisci tutti i pazienti",
      link: "/admin/patients",
    },
    {
      icon: "🩺",
      title: "Medici",
      desc: "Gestisci i medici registrati",
      link: "/admin/doctors",
    },
    {
      icon: "➕",
      title: "Crea Utente",
      desc: "Aggiungi un nuovo paziente o medico",
      link: "/admin/create-user",
    },
  ];

  return (
    <DashboardLayout title="Pannello di Controllo">
      <div style={styles.grid}>
        {cards.map((c) => (
          <Link key={c.title} to={c.link} style={styles.card}>
            <div style={styles.icon}>{c.icon}</div>
            <h3 style={styles.title}>{c.title}</h3>
            <p style={styles.desc}>{c.desc}</p>
          </Link>
        ))}
      </div>
    </DashboardLayout>
  );
}

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "#1e1e1e",
    padding: "20px",
    borderRadius: "10px",
    textDecoration: "none",
    color: "white",
    boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
    transition: "0.2s",
  },
  icon: {
    fontSize: "36px",
    marginBottom: "10px",
  },
  title: {
    margin: "0 0 6px",
  },
  desc: {
    margin: 0,
    opacity: 0.8,
  },
};
