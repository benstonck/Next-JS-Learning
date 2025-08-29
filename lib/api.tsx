import axios from "axios";
import { getToken, getRefreshToken } from "./auth";

const BASE_URL = "http://45.143.62.145:8020/api/User";
const LANGUAGE_BASE_URL = "http://45.143.62.145:8020/api/v1/language";


// === User APIs ===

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
  try {
    if (token) {
      await axios.post(
        `${BASE_URL}/Logout`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
    }
  } catch (err) {
    console.warn("Logout request failed (probably expired token)", err);
  } finally {
    localStorage.removeItem("authToken");
    localStorage.removeItem("refreshToken");
  }
};

// === Language APIs ===

//Get Languages

export const getLanguages = async () => {
  const token = getToken();
  console.log("Auth token:", token); 
  const res = await axios.get(
    `${LANGUAGE_BASE_URL}/?PageSize=100&PageNumber=1`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data.data.data;
};

// Get language by ID
export const getLanguageById = async (id: number) => {
  const token = getToken();
  const res = await axios.get(`${LANGUAGE_BASE_URL}/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data.data;
};

// Add Language

export const createLanguage = async (payload: { languageName: string; languageCode: string }) => {
  const token = getToken();
  const res = await axios.post(`${LANGUAGE_BASE_URL}`, payload, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// Update Language
export const updateLanguage = async (
  id: number,
  payload: { languageName: string; languageCode: string }
) => {
  const token = getToken();
  const res = await axios.put(`${LANGUAGE_BASE_URL}/${id}`, payload, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// === Delete Language (Permanent) ===
export const deleteLanguage = async (id: number) => {
  const token = getToken();
  const res = await axios.delete(`${LANGUAGE_BASE_URL}/${id}/permanent`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};


