import { useState, useEffect } from "react";
import DashboardLayout from "../../../components/DashboardLayout";
import DayView from "./DayView";
import WeekView from "./WeekView";
import MonthView from "./MonthView";
import { api } from "../../../lib/api";
import { useAuth } from "../../../context/AuthContext";

export default function DoctorCalendar() {
  const { user, loading } = useAuth();

  const [view, setView] = useState("day");
  const [serviceTypeId, setServiceTypeId] = useState("");
  const [services, setServices] = useState([]);

  // data selezionata dal calendario
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    if (!user) return;
    if (user.role !== "DOCTOR") return;

    loadServices(user.doctorId);
  }, [user]);

  const loadServices = async (doctorId) => {
    const res = await api.get(`/api/service-types/doctor/${doctorId}`);
    if (res) setServices(res);
  };

  if (loading) {
    return (
      <DashboardLayout title="Calendario">
        <p>Caricamento...</p>
      </DashboardLayout>
    );
  }

  if (!user || user.role !== "DOCTOR") {
    return (
      <DashboardLayout title="Calendario">
        <p>Solo i medici possono accedere al calendario.</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Calendario">
      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <button
          className={view === "day" ? "primary-btn" : "secondary-btn"}
          onClick={() => setView("day")}
        >
          Giorno
        </button>

        <button
          className={view === "week" ? "primary-btn" : "secondary-btn"}
          onClick={() => setView("week")}
        >
          Settimana
        </button>

        <button
          className={view === "month" ? "primary-btn" : "secondary-btn"}
          onClick={() => setView("month")}
        >
          Mese
        </button>
      </div>

      <div style={{ marginBottom: 20 }}>
        <label style={{ marginRight: 10 }}>Servizio:</label>
        <select
          value={serviceTypeId}
          onChange={(e) => setServiceTypeId(e.target.value)}
          style={{ padding: 6 }}
        >
          <option value="">-- Seleziona servizio --</option>

          {services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} ({s.durationMinutes} min)
            </option>
          ))}
        </select>
      </div>

      {serviceTypeId && (
        <>
          {view === "day" && (
            <DayView initialDate={selectedDate} />
          )}


          {view === "week" && (
            <WeekView doctorId={user.doctorId} serviceTypeId={serviceTypeId} />
          )}

          {view === "month" && (
            <MonthView
              doctorId={user.doctorId}
              serviceTypeId={serviceTypeId}
              onSelectDate={(d) => {
                setSelectedDate(d); // SALVA LA DATA
                setView("day");     // PASSA ALLA VISTA GIORNALIERA
              }}
            />
          )}
        </>
      )}

      {!serviceTypeId && (
        <p style={{ marginTop: 20, color: "#666" }}>
          Seleziona un servizio per visualizzare il calendario.
        </p>
      )}
    </DashboardLayout>
  );
}