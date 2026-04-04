import { useState } from "react";

export default function ServiceModal({ title, onClose, onSubmit, initialData }) {
  const [form, setForm] = useState({
    name: initialData?.name || "",
    description: initialData?.description || "",
    price: initialData?.price || 0,
    durationMinutes: initialData?.durationMinutes || 30,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h2>{title}</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label}>Nome</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <label style={styles.label}>Descrizione</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            style={styles.textarea}
          />

          <div style={styles.row}>
            <div style={styles.col}>
              <label style={styles.label}>Prezzo (€)</label>
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                style={styles.input}
                min="0"
                required
              />
            </div>

            <div style={styles.col}>
              <label style={styles.label}>Durata (minuti)</label>
              <input
                type="number"
                name="durationMinutes"
                value={form.durationMinutes}
                onChange={handleChange}
                style={styles.input}
                min="1"
                required
              />
            </div>
          </div>

          <div style={styles.buttons}>
            <button type="submit" className="primary-btn">
              Salva
            </button>
            <button type="button" className="danger-btn" onClick={onClose}>
              Annulla
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    background: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
  },
  modal: {
    background: "#1e1e1e",
    padding: "25px",
    borderRadius: "10px",
    width: "420px",
    color: "white",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  label: {
    fontSize: "14px",
    marginBottom: "4px",
  },
  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #444",
    background: "#2a2a2a",
    color: "white",
  },
  textarea: {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #444",
    background: "#2a2a2a",
    color: "white",
    minHeight: "70px",
  },
  row: {
    display: "flex",
    gap: "12px",
  },
  col: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },
  buttons: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    marginTop: "10px",
  },
};