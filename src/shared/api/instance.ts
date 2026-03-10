import axios from "axios";

import { SESSION_KEYS } from "../constants/storage.ts";

export const instance = axios.create({
  baseURL: "http://localhost:8080/api",
  withCredentials: false,
});

instance.interceptors.request.use((config) => {
  const token = localStorage.getItem(SESSION_KEYS.ACCESS_TOKEN);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
