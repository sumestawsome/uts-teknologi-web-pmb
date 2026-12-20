import { createContext, useContext } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import apiClient from "../api/apiClient";

const PendaftaranContext = createContext(null);

// 1. Hook Daftar Pendaftar Publik (tanpa NIK dan nilai rapor)
export function usePendaftaranList({
  page = 1,
  keyword = "",
  prodi_id = "",
  limit = 8,
} = {}) {
  return useQuery({
    queryKey: ["pendaftarans", "public", { page, keyword, prodi_id, limit }],
    queryFn: async () => {
      const params = { page, limit };
      if (keyword) params.keyword = keyword;
      if (prodi_id) params.prodi_id = prodi_id;

      const res = await apiClient.get("/pendaftarans", { params });
      return res.data;
    },
    placeholderData: (previousData) => previousData,
  });
}

// 2. Hook Detail Pendaftar Publik (tanpa NIK dan nilai rapor)
export function usePendaftaranDetail(id) {
  return useQuery({
    queryKey: ["pendaftarans", "public", "detail", id],
    queryFn: async () => {
      const res = await apiClient.get(`/pendaftarans/${id}`);
      return res.data?.data || res.data;
    },
    enabled: Boolean(id),
  });
}

// 3. Hook Daftar Lengkap Pendaftar Khusus Panitia (Admin)
export function useAdminPendaftaranList({
  page = 1,
  keyword = "",
  prodi_id = "",
  status = "",
  limit = 10,
} = {}) {
  return useQuery({
    queryKey: ["pendaftarans", "admin", "list", { page, keyword, prodi_id, status, limit }],
    queryFn: async () => {
      const params = { page, limit };
      if (keyword) params.keyword = keyword;
      if (prodi_id) params.prodi_id = prodi_id;
      if (status) params.status = status;

      const res = await apiClient.get("/admin/pendaftarans", { params });
      return res.data;
    },
    placeholderData: (previousData) => previousData,
  });
}

// 4. Hook Statistik Agregasi Database Khusus Panitia (Admin)
export function usePendaftaranStats() {
  return useQuery({
    queryKey: ["pendaftarans", "admin", "stats"],
    queryFn: async () => {
      const res = await apiClient.get("/admin/pendaftarans/stats");
      return res.data?.data || res.data;
    },
  });
}

// 5. Hook Daftar Program Studi untuk Filter & Dropdown Form
export function useProgramStudiList() {
  return useQuery({
    queryKey: ["program-studis"],
    queryFn: async () => {
      const res = await apiClient.get("/program-studis");
      return res.data?.data || res.data;
    },
    staleTime: 1000 * 60 * 5,
  });
}

export function PendaftaranProvider({ children }) {
  const queryClient = useQueryClient();

  const addPendaftaran = useMutation({
    mutationFn: async (formData) => {
      return await apiClient.post("/pendaftarans", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pendaftarans"] });
    },
  });

  // Update data multipart memakai POST dengan query spoofing ?_method=PUT
  const updatePendaftaran = useMutation({
    mutationFn: async ({ id, formData }) => {
      return await apiClient.post(`/pendaftarans/${id}?_method=PUT`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pendaftarans"] });
    },
  });

  const deletePendaftaran = useMutation({
    mutationFn: async (id) => {
      return await apiClient.delete(`/pendaftarans/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["pendaftarans"] });
    },
  });

  return (
    <PendaftaranContext.Provider
      value={{
        addPendaftaran,
        updatePendaftaran,
        deletePendaftaran,
      }}
    >
      {children}
    </PendaftaranContext.Provider>
  );
}

export function usePendaftaran() {
  const context = useContext(PendaftaranContext);
  if (!context) {
    throw new Error("usePendaftaran harus digunakan di dalam <PendaftaranProvider />");
  }
  return context;
}
