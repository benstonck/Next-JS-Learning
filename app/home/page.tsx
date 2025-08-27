"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import { logoutUser } from "../../lib/api";

export default function HomePage() {
  const router = useRouter();

  // Protect route
  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login");
    }
  }, []);

  const handleLogout = async () => {
    await logoutUser();
    router.push("/login");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-green-100 p-6">
      <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
      <p className="text-gray-700">Welcome to your dashboard </p>

      <button
        onClick={handleLogout}
        className="mt-6 rounded-md bg-red-500 px-4 py-2 text-white hover:bg-red-600">Logout</button>
    </div>
  );
}
