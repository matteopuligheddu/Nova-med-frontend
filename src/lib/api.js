const BASE_URL = "http://localhost:8080";

let onUnauthorized = null;
export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn;
}

export const api = {
  get: async (url) => {
    try {
      const res = await fetch(BASE_URL + url, {
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 401) {
          if (onUnauthorized) onUnauthorized();
          return null;
        }
        if (res.status === 403) {
          throw new Error("Accesso negato");
        }
        throw new Error(await safeError(res));
      }

      return res.json();
    } catch (err) {
      throw new Error(err.message || "Errore di rete");
    }
  },

  post: async (url, body) => {
    try {
      const res = await fetch(BASE_URL + url, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        if (res.status === 401) {
          if (onUnauthorized) onUnauthorized();
          return null;
        }
        if (res.status === 403) {
          throw new Error("Accesso negato");
        }
        throw new Error(await safeError(res));
      }

      return res.json();
    } catch (err) {
      throw new Error(err.message || "Errore di rete");
    }
  },

  put: async (url, body) => {
    try {
      const res = await fetch(BASE_URL + url, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        if (res.status === 401) {
          if (onUnauthorized) onUnauthorized();
          return null;
        }
        if (res.status === 403) {
          throw new Error("Accesso negato");
        }
        throw new Error(await safeError(res));
      }

      return res.json();
    } catch (err) {
      throw new Error(err.message || "Errore di rete");
    }
  },

  delete: async (url) => {
    try {
      const res = await fetch(BASE_URL + url, {
        method: "DELETE",
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 401) {
          if (onUnauthorized) onUnauthorized();
          return null;
        }
        if (res.status === 403) {
          throw new Error("Accesso negato");
        }
        throw new Error(await safeError(res));
      }

      if (res.status === 204) return null;

      try {
        return await res.json();
      } catch {
        return null;
      }
    } catch (err) {
      throw new Error(err.message || "Errore di rete");
    }
  },
  patch: async (url, body) => {
  try {
    const res = await fetch(BASE_URL + url, {
      method: "PATCH",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : null,
    });

    if (!res.ok) {
      if (res.status === 401) {
        if (onUnauthorized) onUnauthorized();
        return null;
      }
      if (res.status === 403) {
        throw new Error("Accesso negato");
      }
      throw new Error(await safeError(res));
    }

    try {
      return await res.json();
    } catch {
      return null;
    }
  } catch (err) {
    throw new Error(err.message || "Errore di rete");
  }
},
};

async function safeError(res) {
  try {
    const data = await res.json();
    return data.message || data.error || "Errore nella richiesta";
  } catch {
    return "Errore nella richiesta";
  }
}