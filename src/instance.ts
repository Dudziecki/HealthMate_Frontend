import axios from "axios";

import { ACCESS_TOKEN_KEY } from "./features/auth/model/authSlice";

export const instance = axios.create({
  baseURL: "http://localhost:8080/api",
  withCredentials: false,
});

instance.interceptors.request.use((config) => {
  const token = localStorage.getItem(ACCESS_TOKEN_KEY);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
