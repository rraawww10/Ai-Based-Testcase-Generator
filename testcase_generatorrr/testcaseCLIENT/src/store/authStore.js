import { create } from "zustand";
import { api, setAuthToken } from "../api/client.js";

const storedToken = localStorage.getItem("tcg_token");
if (storedToken) setAuthToken(storedToken);

export const useAuthStore = create((set) => ({
  token: storedToken,
  user: JSON.parse(localStorage.getItem("tcg_user") || "null"),
  loading: false,
  error: "",
  login: async (payload) => {
    set({ loading: true, error: "" });
    try {
      const { data } = await api.post("/auth/login", payload);
      localStorage.setItem("tcg_token", data.token);
      localStorage.setItem("tcg_user", JSON.stringify(data.user));
      setAuthToken(data.token);
      set({ token: data.token, user: data.user, loading: false });
      return data.user;
    } catch (error) {
      set({ error: error.response?.data?.message || "Login failed", loading: false });
      throw error;
    }
  },
  signup: async (payload) => {
    set({ loading: true, error: "" });
    try {
      const { data } = await api.post("/auth/signup", payload);
      localStorage.setItem("tcg_token", data.token);
      localStorage.setItem("tcg_user", JSON.stringify(data.user));
      setAuthToken(data.token);
      set({ token: data.token, user: data.user, loading: false });
      return data.user;
    } catch (error) {
      set({ error: error.response?.data?.message || "Signup failed", loading: false });
      throw error;
    }
  },
  logout: () => {
    localStorage.removeItem("tcg_token");
    localStorage.removeItem("tcg_user");
    setAuthToken(null);
    set({ token: null, user: null });
  }
}));
