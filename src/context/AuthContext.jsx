import { createContext, useContext, useEffect, useState } from "react";
import { api, setUnauthorizedHandler } from "../lib/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Logout centralizzato
  const logout = async () => {
    try {
      await api.post("/api/auth/logout");
    } catch {
      // Ignora errori del logout
    }
    setUser(null);
  };

  // Logout automatico sui 401
  useEffect(() => {
    setUnauthorizedHandler(() => {
      setUser(null);
    });
  }, []);

  // Carica l'utente loggato all'avvio
  useEffect(() => {
    const loadUser = async () => {
      try {
        const me = await api.get("/api/auth/me");

        // Se deve cambiare password → redirect immediato
        if (me.mustChangePassword) {
          window.location.href = "/change-password";
          return;
        }

        setUser(me);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      await api.post("/api/auth/login", { email, password });
      const me = await api.get("/api/auth/me");

      // Se deve cambiare password → redirect immediato
      if (me.mustChangePassword) {
        window.location.href = "/change-password";
        return { success: true, user: me };
      }

      setUser(me);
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