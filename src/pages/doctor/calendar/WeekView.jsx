import { useEffect, useState } from "react";
import { api } from "../../../lib/api";
import "./WeekView.css"; // puoi aggiungere stile qui

export default function WeekView({ doctorId, serviceTypeId }) {
  const [week, setWeek] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!doctorId || !serviceTypeId) return;
    loadWeek();
  }, [doctorId, serviceTypeId]);

  const loadWeek = async () => {
    setLoading(true);

    const today = new Date().toISOString().split("T")[0];

    const res = await api.get(
      `/api/calendar/doctor/${doctorId}/service/${serviceTypeId}/weekly?date=${today}`
    );

    setWeek(res);
    setLoading(false);
  };

  if (loading) return <p>Caricamento...</p>;
  if (!week) return <p>Nessun dato settimanale disponibile.</p>;

  return (
    <div className="week-grid">
      {week.days.map((day) => (
        <div key={day.date} className="week-day">
          <h4>{day.date}</h4>

          {day.slots.map((slot, i) => (
            <div
              key={i}
              className={`slot ${slot.booked ? "booked" : "free"}`}
            >
              {slot.startTime.substring(0, 5)} – {slot.endTime.substring(0, 5)}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}