// Save tokens
export const setToken = (token: string) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("authToken", token);
  }
};

export const setRefreshToken = (refreshToke: string) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("refreshToken", refreshToke);
  }
};

// Get tokens
export const getToken = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("authToken");
  }
  return null;
};

export const getRefreshToken = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("refreshToken");
  }
  return null;
};

// Check auth
export const isAuthenticated = () => !!getToken();
