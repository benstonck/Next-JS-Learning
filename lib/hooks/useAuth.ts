import { useMutation } from "@tanstack/react-query";
import { loginUser, logoutUser } from "../api";
import { setToken, setRefreshToken } from "../auth";

// Login
export const useLogin = () =>
  useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      if (data?.token) {
        setToken(data.token);
        if (data.refreshToken) setRefreshToken(data.refreshToken);
      }
    },
  });

// Logout
export const useLogout = () =>
  useMutation({
    mutationFn: logoutUser,
    onSuccess: () => {
      localStorage.removeItem("authToken");
      localStorage.removeItem("refreshToken");
    },
  });
