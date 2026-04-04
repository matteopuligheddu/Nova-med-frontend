import { useEffect, useState } from "react";
import { api } from "../../../lib/api";


export default function MonthView({ doctorId, serviceTypeId, onSelectDate }) {
  const [month, setMonth] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  });

  const [calendar, setCalendar] = useState(null);

  useEffect(() => {
    if (!doctorId || !serviceTypeId) return;

    api.get(
      `/api/appointments/doctor/${doctorId}/service/${serviceTypeId}/calendar/month?month=${month}`
    )
      .then((res) => setCalendar(res))
      .catch(() => setCalendar(null));
  }, [doctorId, serviceTypeId, month]);

  if (!calendar) return null;

  const days = calendar.days;

  return (
    <div style={styles.wrapper}>
      <h3>Calendario mensile</h3>

      <div style={styles.grid}>
        {days.map((d) => {
          const freeSlots = d.slots.filter((s) => !s.booked).length;

          return (
            <div
              key={d.date}
              style={styles.day}
              onClick={() => onSelectDate(d.date)}
            >
              <div>{d.date.split("-")[2]}</div>

              {freeSlots > 0 ? (
                <div style={styles.freeDot}></div>
              ) : (
                <div style={styles.busyDot}></div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    background: "#1e1e1e",
    padding: 20,
    borderRadius: 10,
    color: "white",
    marginBottom: 20,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(7, 1fr)",
    gap: 10,
  },
  day: {
    background: "#2a2a2a",
    padding: 10,
    borderRadius: 8,
    cursor: "pointer",
    textAlign: "center",
  },
  freeDot: {
    width: 10,
    height: 10,
    background: "limegreen",
    borderRadius: "50%",
    margin: "8px auto 0",
  },
  busyDot: {
    width: 10,
    height: 10,
    background: "red",
    borderRadius: "50%",
    margin: "8px auto 0",
  },
};