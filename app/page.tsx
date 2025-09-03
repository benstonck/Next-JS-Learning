
"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.replace("/login"); 
    } else {
      router.replace("/home");  
    }
    setLoading(false);
  }, []);

  if (loading) return <div>Loading...</div>;
  return null;
}
