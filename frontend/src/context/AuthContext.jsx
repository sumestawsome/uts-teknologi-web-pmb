import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import apiClient from "../api/apiClient";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const queryClient = useQueryClient();

  const [token, setToken] = useState(() => localStorage.getItem("auth_token") || null);
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("user_data");
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });
  const [isLoading, setIsLoading] = useState(() => Boolean(localStorage.getItem("auth_token")));

  const isAuthenticated = Boolean(token && user);
  const isAdmin = user?.role === "admin";

  const clearSessionState = useCallback(() => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("user_data");
    setToken(null);
    setUser(null);
    queryClient.removeQueries({ queryKey: ["pendaftarans", "admin"] });
  }, [queryClient]);

  // Dengarkan sinyal 401 dari Axios interceptor agar state React tetap sinkron
  useEffect(() => {
    const handleUnauthorized = () => {
      clearSessionState();
      setIsLoading(false);
    };

    window.addEventListener("auth:unauthorized", handleUnauthorized);
    return () => window.removeEventListener("auth:unauthorized", handleUnauthorized);
  }, [clearSessionState]);

  // Verifikasi & sinkronisasi sesi awal melalui GET /profile
  useEffect(() => {
    let active = true;

    async function syncProfile() {
      if (!token) {
        if (active) setIsLoading(false);
        return;
      }

      if (active) setIsLoading(true);
      try {
        const response = await apiClient.get("/profile");
        if (!active) return;
        const freshUser = response.data;
        setUser(freshUser);
        localStorage.setItem("user_data", JSON.stringify(freshUser));
      } catch (err) {
        if (!active) return;
        if (err.response && err.response.status === 401) {
          clearSessionState();
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }

    syncProfile();

    return () => {
      active = false;
    };
  }, [token, clearSessionState]);

  const login = async (email, password) => {
    try {
      const response = await apiClient.post("/login", { email, password });
      const { token: receivedToken, user: receivedUser } = response.data;

      localStorage.setItem("auth_token", receivedToken);
      localStorage.setItem("user_data", JSON.stringify(receivedUser));

      setToken(receivedToken);
      setUser(receivedUser);

      toast.success(`Selamat datang, ${receivedUser.name || "Pengguna"}!`);
      return response.data;
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.errors?.email?.[0] ||
        "Gagal masuk. Periksa kembali kredensial Anda.";
      toast.error(message);
      throw error;
    }
  };

  const register = async (name, email, password) => {
    try {
      const response = await apiClient.post("/register", {
        name,
        email,
        password,
      });

      const { token: receivedToken, user: receivedUser } = response.data;

      localStorage.setItem("auth_token", receivedToken);
      localStorage.setItem("user_data", JSON.stringify(receivedUser));

      setToken(receivedToken);
      setUser(receivedUser);

      toast.success("Pendaftaran akun berhasil.");
      return response.data;
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.errors?.email?.[0] ||
        "Gagal mendaftar. Silakan periksa kembali isian Anda.";
      toast.error(message);
      throw error;
    }
  };

  const logout = async () => {
    try {
      if (token) {
        await apiClient.post("/logout");
      }
    } catch {
      // Abaikan error jaringan agar sesi lokal tetap dapat dibersihkan
    } finally {
      clearSessionState();
      toast.success("Anda telah berhasil keluar dari sesi.");
    }
  };

  const value = {
    user,
    token,
    isAuthenticated,
    isAdmin,
    isLoading,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth harus digunakan di dalam <AuthProvider />");
  }
  return context;
}
