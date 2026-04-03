import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { useSidebar } from "../context/SidebarContext";

export default function DashboardLayout({ title, children }) {
  const { collapsed } = useSidebar();

  return (
    <div style={styles.wrapper}>
      {/* SIDEBAR */}
      <Sidebar />

      {/* CONTENUTO */}
      <div
        style={{
          ...styles.content,
          marginLeft: collapsed ? "70px" : "220px",
        }}
      >
        <Topbar />

        {title && <h1 style={styles.title}>{title}</h1>}

        <div style={styles.inner}>{children}</div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    minHeight: "100vh",
    background: "#121212",
    color: "white",
  },

  content: {
    flex: 1,
    padding: "20px",
    transition: "margin-left 0.3s ease",
  },

  title: {
    marginBottom: "20px",
    fontSize: "24px",
    fontWeight: "600",
  },

  inner: {
    background: "#1e1e1e",
    padding: "20px",
    borderRadius: "10px",
    minHeight: "calc(100vh - 140px)",
  },
};