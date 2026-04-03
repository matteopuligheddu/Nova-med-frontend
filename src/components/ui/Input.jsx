export default function Input({ label, ...props }) {
  return (
    <div style={styles.group}>
      {label && <label style={styles.label}>{label}</label>}
      <input {...props} style={styles.input} />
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
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "15px",
  },
};