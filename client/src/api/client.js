import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});

export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
};

export const downloadExport = async (projectId, format) => {
  const response = await api.get(`/export/${format}/${projectId}`, { responseType: "blob" });
  const url = URL.createObjectURL(response.data);
  const link = document.createElement("a");
  link.href = url;
  link.download = `project-tests.${format === "pdf" ? "pdf" : format === "json" ? "json" : "md"}`;
  link.click();
  URL.revokeObjectURL(url);
};
