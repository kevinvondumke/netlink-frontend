import axios from "axios";

const localHost = typeof window !== "undefined" ? window.location.hostname : "127.0.0.1";
const LOCAL_API = `http://${localHost}:4400`;

const apiBase = import.meta.env.VITE_API_URL ?? LOCAL_API;

const api = axios.create({
  baseURL: apiBase,
  withCredentials: true, // AUTO COOKIEES!
});

export default api;
