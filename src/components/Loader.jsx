export default function Loader() {
  return (
    <div style={styles.wrapper}>
      <div style={styles.spinner}></div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "60vh",
  },
  spinner: {
    width: 40,
    height: 40,
    border: "4px solid #444",
    borderTopColor: "#1976d2",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
  },
};


