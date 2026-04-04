import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./context/ProtectedRoute";
import { SidebarProvider } from "./context/SidebarContext";

// Home (Login + Registrazione)
import Home from "./pages/Home";
import UserProfile from "./pages/profile/UserProfile";


// Change password
import ChangePassword from "./pages/ChangePassword";

// Unauthorized
import Unauthorized from "./pages/Unauthorized";

// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminPatientsList from "./pages/admin/AdminPatientsList";
import AdminPatientDetail from "./pages/admin/AdminPatientDetail";
import AdminDoctorsList from "./pages/admin/AdminDoctorsList";
import AdminDoctorDetail from "./pages/admin/AdminDoctorDetail";
import AdminCreateUser from "./pages/admin/AdminCreateUser";

// Doctor pages
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import DoctorAvailability from "./pages/doctor/DoctorAvailability";
import DoctorVisitsList from "./pages/doctor/DoctorVisitsList";
import DoctorVisitDetail from "./pages/doctor/DoctorVisitDetail";
import DoctorServices from "./pages/doctor/DoctorServices";
import DoctorCalendar from "./pages/doctor/calendar/DoctorCalendar";

// Patient pages
import PatientDashboard from "./pages/patient/PatientDashboard";
import BookVisit from "./pages/patient/BookVisit";
import PatientVisitHistory from "./pages/patient/PatientVisitHistory";
import PatientAppointments from "./pages/patient/PatientAppointments";

export default function App() {
  return (
    <SidebarProvider>
      <Routes>

        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="/change-password" element={<ChangePassword />} />

        {/* -------------------- ADMIN -------------------- */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/patients"
          element={
            <ProtectedRoute adminOnly>
              <AdminPatientsList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/patients/:patientId"
          element={
            <ProtectedRoute adminOnly>
              <AdminPatientDetail />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/doctors"
          element={
            <ProtectedRoute adminOnly>
              <AdminDoctorsList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/doctors/:doctorId"
          element={
            <ProtectedRoute adminOnly>
              <AdminDoctorDetail />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/create-user"
          element={
            <ProtectedRoute adminOnly>
              <AdminCreateUser />
            </ProtectedRoute>
          }
        />

        {/* -------------------- DOCTOR -------------------- */}
        <Route
          path="/doctor"
          element={
            <ProtectedRoute doctorOnly>
              <DoctorDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/doctor/availability"
          element={
            <ProtectedRoute doctorOnly>
              <DoctorAvailability />
            </ProtectedRoute>
          }
        />
        <Route path="/doctor/calendar" 
        element={
          <ProtectedRoute doctorOnly>
            <DoctorCalendar /> 
          </ProtectedRoute>
          } />

        <Route
          path="/doctor/visits"
          element={
            <ProtectedRoute doctorOnly>
              <DoctorVisitsList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/doctor/visits/:id"
          element={
            <ProtectedRoute doctorOnly>
              <DoctorVisitDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/doctor/services"
          element={
            <ProtectedRoute doctorOnly>
              <DoctorServices />
            </ProtectedRoute>
          }
        />

        {/* -------------------- PATIENT -------------------- */}
        <Route
          path="/patient"
          element={
            <ProtectedRoute patientOnly>
              <PatientDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patient/book"
          element={
            <ProtectedRoute patientOnly>
              <BookVisit />
            </ProtectedRoute>
          }
        />

        <Route
          path="/patient/history"
          element={
            <ProtectedRoute patientOnly>
              <PatientVisitHistory />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patient/appointments"
          element={
            <ProtectedRoute patientOnly>
              <PatientAppointments />
            </ProtectedRoute>
          }
        />
        <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <UserProfile />
              </ProtectedRoute>
            }
          />


      </Routes>
    </SidebarProvider>
  );
}