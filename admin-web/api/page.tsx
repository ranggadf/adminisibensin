import axios from "axios";

const api = axios.create({
  baseURL: "http://10.80.2.126:8000/api",
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token =
      localStorage.getItem("admin_token") ||
      localStorage.getItem("token") ||
      localStorage.getItem("access_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  config.headers.Accept = "application/json";

  return config;
});

export default api;