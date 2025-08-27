"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "../../lib/api";
import { setToken, setRefreshToken, isAuthenticated } from "../../lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ userName: "", password: "" });
  const [error, setError] = useState("");

  // Auto redirect if logged in
  useEffect(() => {
    if (isAuthenticated()) {
      router.push("/home");
    }
  }, []);

  const handleChange = (e: { target: { name: any; value: any; }; }) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    setError("");

    try {
      const data = await loginUser(form);

      if (data?.token) {
        setToken(data.token);
        if (data.refreshToken) setRefreshToken(data.refreshToken);
        router.push("/home");
      } else {
        setError("Invalid response from server");
      }
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Login failed");
      }
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-sm rounded-lg bg-white p-6 shadow-md">
        <h2 className="mb-4 text-center text-2xl font-bold">Login</h2>
        {error && <p className="mb-2 text-red-500 text-sm">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" name="userName" placeholder="Username" value={form.userName} onChange={handleChange}
            className="w-full rounded-md border px-3 py-2 focus:outline-none focus:ring focus:ring-blue-500" required/>
          <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange}
            className="w-full rounded-md border px-3 py-2 focus:outline-none focus:ring focus:ring-blue-500" required/>
          <button type="submit"
            className="w-full rounded-md bg-blue-600 py-2 text-white hover:bg-blue-700" > Login </button>
        </form>
      </div>
    </div>
  );
}
