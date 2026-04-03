export default function Button({ children, variant = "primary", ...props }) {
  return (
    <button {...props} style={{ ...styles.base, ...styles[variant] }}>
      {children}
    </button>
  );
}

const styles = {
  base: {
    padding: "10px 15px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "500",
  },
  primary: {
    background: "#007bff",
    color: "white",
  },
  danger: {
    background: "#dc3545",
    color: "white",
  },
  warning: {
    background: "#ffc107",
    color: "black",
  },
  success: {
    background: "#28a745",
    color: "white",
  },
  secondary: {
    background: "#6c757d",
    color: "white",
  },
};