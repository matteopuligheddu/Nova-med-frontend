export default function Select({ label, children, ...props }) {
  return (
    <div style={styles.group}>
      {label && <label style={styles.label}>{label}</label>}
      <select {...props} style={styles.select}>
        {children}
      </select>
    </div>
  );
}

const styles = {
  group: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
  },
  label: {
    fontWeight: "500",
  },
  select: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "15px",
    background: "white",
  },
};
