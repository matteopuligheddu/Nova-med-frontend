import { useAuth } from "../context/AuthContext";
import { useSidebar } from "../context/SidebarContext";
import { useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

export default function Topbar() {
  const { user, logout } = useAuth();
  const { toggleMobile } = useSidebar();
  const location = useLocation();

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Chiudi dropdown cliccando fuori
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Breadcrumb dinamico migliorato
  const path = location.pathname
    .split("/")
    .filter(Boolean)
    .map((segment) =>
      segment
        .replace("-", " ")
        .replace(/\b\w/g, (c) => c.toUpperCase())
    );

  return (
    <div style={styles.topbar}>
      {/* Pulsante mobile */}
      <button style={styles.menuBtn} onClick={toggleMobile}>☰</button>

      {/* Breadcrumb */}
      <div style={styles.breadcrumb}>
        {path.map((segment, i) => (
          <span key={i}>
            {segment}
            {i < path.length - 1 && " / "}
          </span>
        ))}
      </div>

      {/* Avatar + dropdown */}
      <div style={styles.avatarWrapper} ref={dropdownRef}>
        <div
          style={styles.avatar}
          onClick={() => setOpen((prev) => !prev)}
        >
          {user?.firstName?.charAt(0)?.toUpperCase() || "👤"}
        </div>

        {open && (
          <div style={styles.dropdown}>
            <div style={styles.dropdownItem}>
              {user?.firstName} {user?.lastName}
            </div>

            <div
              style={styles.dropdownItem}
              onClick={logout}
            >
              Logout
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  topbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  menuBtn: {
    fontSize: "22px",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    color: "white",
  },
  breadcrumb: {
    fontSize: "16px",
    opacity: 0.85,
    textTransform: "capitalize",
  },

  /* AVATAR + DROPDOWN */
  avatarWrapper: {
    position: "relative",
  },
  avatar: {
    width: "35px",
    height: "35px",
    borderRadius: "50%",
    background: "#444",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
    transition: "0.2s",
  },

  dropdown: {
    position: "absolute",
    right: 0,
    top: "45px",
    background: "#2a2a2a",
    borderRadius: "8px",
    padding: "8px 0",
    minWidth: "140px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
    animation: "fadeIn 0.15s ease",
    zIndex: 1000,
  },
  dropdownItem: {
    padding: "10px 15px",
    color: "white",
    cursor: "pointer",
    transition: "0.2s",
  },
};