import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080"
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    // Safer way to set headers in Axios
    config.headers.set("Authorization", `Bearer ${token}`);
  }

  return config;
});

export default API;