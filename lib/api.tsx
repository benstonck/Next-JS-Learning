import axios from "axios";
import { getToken, getRefreshToken } from "./auth";

const BASE_URL = "http://45.143.62.145:8020/api/User";

// Login
export const loginUser = async (credentials: { userName: string; password: string; }) => {
  const res = await axios.post(`${BASE_URL}/Login`, credentials);
  return res.data;
};

// Refresh Token
export const refreshTokenApi = async () => {
  const refreshToken = getRefreshToken();
  const res = await axios.post(`${BASE_URL}/RefreshToken`, { refreshToken });
  return res.data;
};

// Logout
export const logoutUser = async () => {
  const token = getToken();
  if (token) {
    await axios.post(
      `${BASE_URL}/Logout`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
  }
  localStorage.removeItem("authToken");
  localStorage.removeItem("refreshToken");
};

