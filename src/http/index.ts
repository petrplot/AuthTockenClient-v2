import axios, { type InternalAxiosRequestConfig } from "axios";
import type { AuthResponse } from "../models/AuthResponse";

export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const $api = axios.create({
  withCredentials: true,
  baseURL: API_URL,
});

// Флаги для предотвращения дублирования запросов на рефреш
let isRefreshing = false;
let failedQueue: any[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(token);
  });
  failedQueue = [];
};

$api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem("token");
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

$api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._isRetry) {
      if (isRefreshing) {
        // Если рефреш уже идет, кладем запрос в очередь
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return $api.request(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._isRetry = true;
      isRefreshing = true;

      return new Promise((resolve, reject) => {
        // Вызываем рефреш
        axios.get<AuthResponse>(`${API_URL}/user/refresh`, { withCredentials: true })
          .then(({ data }) => {
            localStorage.setItem("token", data.accessToken);
            $api.defaults.headers.common["Authorization"] = `Bearer ${data.accessToken}`;
            originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
            processQueue(null, data.accessToken);
            resolve($api.request(originalRequest));
          })
          .catch((err) => {
            processQueue(err, null);
            localStorage.removeItem("token");
            // Важно: здесь можно сделать редирект или выбросить кастомное событие
            window.location.href = "/auth";
            reject(err);
          })
          .finally(() => {
            isRefreshing = false;
          });
      });
    }

    throw error;
  }
);

export default $api;
