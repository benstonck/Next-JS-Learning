"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useLogin } from "@/lib/hooks/useAuth";
import { isAuthenticated } from "@/lib/auth";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

// Define schema
const loginSchema = z.object({
  userName: z.string().min(4, "Username is required"),
  password: z.string().min(4, "Password must be at least 6 characters"),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const loginMutation = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });


  useEffect(() => {
    if (isAuthenticated()) router.push("/home");
  }, []);

  const onSubmit = (data: LoginForm) => {
    loginMutation.mutate(data, {
      onSuccess: () => router.push("/home"),
    });
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-sm rounded-lg bg-white p-6 shadow-md">
        <h2 className="mb-4 text-center text-2xl font-bold">Login</h2>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <input type="text" placeholder="Username" {...register("userName")} 
          className="w-full rounded-md border px-3 py-2"/>
          {errors.userName && (
            <p className="text-red-500 text-sm">{errors.userName.message}</p>
          )}

          <input type="password" placeholder="Password"
            {...register("password")}
            className="w-full rounded-md border px-3 py-2"/>
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password.message}</p>
          )}

          <button type="submit"
            disabled={loginMutation.isPending}
            className="w-full rounded-md bg-blue-600 py-2 text-white hover:bg-blue-700">
            {loginMutation.isPending ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
