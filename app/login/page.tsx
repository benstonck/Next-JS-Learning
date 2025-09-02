"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useLogin } from "@/lib/hooks/useAuth";
import { isAuthenticated } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ userName: "", password: "" });
  const [error, setError] = useState("");

  const loginMutation = useLogin();

  useEffect(() => {
    if (isAuthenticated()) router.push("/home");
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    loginMutation.mutate(form, {
      onSuccess: () => router.push("/home"),
      onError: (err: any) => setError(err.message || "Login failed"),
    });
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-sm rounded-lg bg-white p-6 shadow-md">
        <h2 className="mb-4 text-center text-2xl font-bold">Login</h2>
        {error && <p className="mb-2 text-red-500 text-sm">{error}</p>}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" name="userName" placeholder="Username"
            value={form.userName} onChange={(e) => setForm({ ...form, userName: e.target.value })}
            className="w-full rounded-md border px-3 py-2" required/>
          <input type="password" name="password" placeholder="Password"
            value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full rounded-md border px-3 py-2" required/>
          <button type="submit" disabled={loginMutation.isPending}
            className="w-full rounded-md bg-blue-600 py-2 text-white hover:bg-blue-700">
            {loginMutation.isPending ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
