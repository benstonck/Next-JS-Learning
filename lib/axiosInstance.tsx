import axios from "axios";
import { getToken, getRefreshToken, setToken } from "./auth";
import { refreshTokenApi } from "./api"; 

const api = axios.create({
  baseURL: "http://45.143.62.145:8020/api",
});

// Attach access token to requests
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle expired token (401 errors)
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = getRefreshToken();
        if (refreshToken) {
          const data = await refreshTokenApi();
          if (data?.token) {
            setToken(data.token);
            originalRequest.headers.Authorization = `Bearer ${data.token}`;
            return api(originalRequest);
          }
        }
      } catch (err) {
        console.error("Refresh token failed", err);
      }
    }
    return Promise.reject(error);
  }
);

export default api;
