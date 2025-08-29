
// import { redirect } from "next/navigation";
// import { getToken } from "@/lib/auth";

// export default function Home() {
//   const token = getToken();

//   if (!token) {
//     redirect("/login"); 
//   }
//   return <div> Loading... </div>
// }

// "use client";

// import React, { useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { isAuthenticated } from "@/lib/auth";

// export default function Home() {
//   const router = useRouter();

//   useEffect(() => {
//     if (!isAuthenticated()) {
//       router.push("/login");
//     }
//   }, []);

//   return <div>Loading...</div>;
// }


"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.replace("/login");  // ✅ use replace to prevent going back
    } else {
      router.replace("/home");   // ✅ send authenticated users to dashboard
    }
    setLoading(false);
  }, []);

  if (loading) return <div>Loading...</div>;
  return null;
}

