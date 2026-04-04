import { createContext, useContext, useEffect, useState } from "react";
import { api, setUnauthorizedHandler } from "../lib/api";
import { useLocation } from "react-router-dom";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  const logout = async () => {
    try {
      await api.post("/api/auth/logout");
    } catch {}
    setUser(null);
  };

  useEffect(() => {
    setUnauthorizedHandler(() => {
      setUser(null);
    });
  }, []);

  useEffect(() => {
    const loadUser = async () => {
      if (location.pathname === "/register") {
        setLoading(false);
        return;
      }

      try {
        const me = await api.get("/api/auth/me");

        if (me.mustChangePassword && location.pathname !== "/change-password") {
          window.location.href = "/change-password";
          return;
        }

        
        setUser({
          userId: me.userId,
          role: me.role,
          patientId: me.patientId ?? null,
          doctorId: me.doctorId ?? null,
          mustChangePassword: me.mustChangePassword
        });

      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, [location.pathname]);

  const login = async (email, password) => {
    setLoading(true);
    try {
      await api.post("/api/auth/login", { email, password });
      const me = await api.get("/api/auth/me");

      if (me.mustChangePassword) {
        window.location.href = "/change-password";
        return { success: true, user: me };
      }

      
      setUser({
        userId: me.userId,
        role: me.role,
        patientId: me.patientId ?? null,
        doctorId: me.doctorId ?? null,
        mustChangePassword: me.mustChangePassword
      });

      return { success: true, user: me };
    } catch (err) {
      return { success: false, message: err.message };
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}