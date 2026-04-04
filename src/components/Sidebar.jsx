import { Link, useLocation } from "react-router-dom";
import { useSidebar } from "../context/SidebarContext";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
  const { user, logout } = useAuth();
  const role = user?.role;

  const { collapsed, mobileOpen, toggleCollapse, closeMobile } = useSidebar();
  const location = useLocation();

  const roleLabel = {
    PATIENT: "Paziente",
    DOCTOR: "Medico",
    ADMIN: "Amministratore",
  };

  // MENU 
  const menu = {
  PATIENT: [
    { to: "/patient/book", label: "Prenota visita", icon: "➕" },
    { to: "/patient/appointments", label: "Le mie visite", icon: "📋" },
    { to: "/profile", label: "Profilo", icon: "👤" },
  ],

  DOCTOR: [
    { to: "/doctor/visits", label: "Le mie visite", icon: "🩺" },
    { to: "/doctor/availability", label: "Disponibilità", icon: "📅" },
    { to: "/doctor/services", label: "I miei servizi", icon: "💼" },
    { to: "/doctor/calendar", label: "Calendario", icon: "📆" },
    { to: "/profile", label: "Profilo", icon: "👤" },
  ],

  ADMIN: [
    { to: "/admin", label: "Dashboard", icon: "🛠️" },
    { to: "/admin/create-user", label: "Crea utente", icon: "➕" },
    { to: "/admin/patients", label: "Pazienti", icon: "🧑‍🤝‍🧑" },
    { to: "/admin/doctors", label: "Medici", icon: "🩺" },
    { to: "/profile", label: "Profilo", icon: "👤" },
  ],
};

  const items = menu[role] || [];

  return (
    <>
      {mobileOpen && <div style={styles.overlay} onClick={closeMobile} />}

      <div
        style={{
          ...styles.sidebar,
          width: collapsed ? "70px" : "220px",
        }}
      >
        {/* TOP BAR */}
        <div style={styles.top}>
          {!collapsed && <h2 style={styles.title}>Menu</h2>}
          <button onClick={toggleCollapse} style={styles.collapseBtn}>
            {collapsed ? "➡" : "⬅"}
          </button>
        </div>

        {/* USER BOX */}
        <div style={styles.userBox}>
          <div style={styles.avatar}>
            {user?.firstName?.charAt(0)?.toUpperCase() || "👤"}
          </div>

          {!collapsed && (
            <div>
              <div style={styles.userName}>
                {user?.firstName} {user?.lastName}
              </div>
              <div style={styles.userRole}>{roleLabel[role]}</div>
            </div>
          )}
        </div>

        {/* MENU */}
        <nav style={styles.nav}>
          {items.map((item) => {
            const isActive = location.pathname === item.to;

            return (
              <Link
                key={item.to}
                to={item.to}
                style={{
                  ...styles.link,
                  background: isActive ? "#444" : "#2a2a2a",
                  fontWeight: isActive ? "600" : "400",
                  justifyContent: collapsed ? "center" : "flex-start",
                  position: "relative",
                }}
                onClick={closeMobile}
              >
                {isActive && <div style={styles.activeIndicator} />}

                <span style={{ marginRight: collapsed ? "0" : "10px" }}>
                  {item.icon}
                </span>

                {!collapsed && item.label}
              </Link>
            );
          })}
        </nav>

        {/* LOGOUT */}
        <div
          style={styles.logoutBox}
          onClick={() => {
            logout();
            closeMobile();
          }}
        >
          <span style={{ marginRight: collapsed ? "0" : "10px" }}>🔓</span>
          {!collapsed && "Logout"}
        </div>
      </div>
    </>
  );
}

const styles = {
  sidebar: {
    position: "fixed",
    top: 0,
    bottom: 0,
    left: 0,
    background: "#1e1e1e",
    color: "white",
    padding: "15px",
    transition: "width 0.3s ease",
    zIndex: 1000,
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
  },
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    background: "rgba(0,0,0,0.4)",
    zIndex: 999,
  },
  top: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  title: {
    fontSize: "18px",
    margin: 0,
  },
  collapseBtn: {
    background: "transparent",
    border: "none",
    color: "white",
    cursor: "pointer",
    fontSize: "18px",
  },
  userBox: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "20px",
    padding: "10px",
    background: "#2a2a2a",
    borderRadius: "8px",
  },
  avatar: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "#444",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
    color: "white",
  },
  userName: {
    fontSize: "15px",
    fontWeight: "600",
  },
  userRole: {
    fontSize: "12px",
    opacity: 0.7,
    textTransform: "capitalize",
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  link: {
    color: "white",
    textDecoration: "none",
    padding: "8px",
    borderRadius: "6px",
    background: "#2a2a2a",
    display: "flex",
    alignItems: "center",
    transition: "all 0.2s ease",
  },
  activeIndicator: {
    position: "absolute",
    left: 0,
    top: "50%",
    transform: "translateY(-50%)",
    width: "4px",
    height: "60%",
    background: "#00b4ff",
    borderRadius: "4px",
    transition: "all 0.3s ease",
  },
  logoutBox: {
    marginTop: "auto",
    padding: "10px",
    background: "#2a2a2a",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    transition: "all 0.2s ease",
  },
};