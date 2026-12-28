import { createContext, useContext, useEffect, useState } from "react";
import api, { ENDPOINTS } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("recycle_ai_user") || "null"); }
    catch { return null; }
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("recycle_ai_token")) return;
    // Optional profile refresh. The app remains usable if your backend uses another route.
    api.get(ENDPOINTS.profile).then(({ data }) => {
      const profile = data?.user || data?.data || data;
      if (profile && typeof profile === "object") {
        setUser(profile);
        localStorage.setItem("recycle_ai_user", JSON.stringify(profile));
      }
    }).catch(() => {});
  }, []);

  async function login(credentials) {
    setLoading(true);
    try {
      const { data } = await api.post(ENDPOINTS.login, credentials);
      const token = data?.token || data?.access_token || data?.data?.token;
      const currentUser = data?.user || data?.data?.user || data?.data;
      if (!token) throw new Error("Login response did not contain a token. Check your backend response format.");
      localStorage.setItem("recycle_ai_token", token);
      localStorage.setItem("recycle_ai_user", JSON.stringify(currentUser || {}));
      setUser(currentUser || {});
      return data;
    } finally { setLoading(false); }
  }

  async function register(details) {
    setLoading(true);
    try { return (await api.post(ENDPOINTS.register, details)).data; }
    finally { setLoading(false); }
  }

  async function logout() {
    try { await api.post(ENDPOINTS.logout); } catch {}
    localStorage.removeItem("recycle_ai_token");
    localStorage.removeItem("recycle_ai_user");
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, loading, login, register, logout, setUser }}>
    {children}
  </AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
