"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function DashboardRouter() {
  const router = useRouter();

  useEffect(() => {
    // Mock role check
    // In a real app, you'd get this from Firebase Auth custom claims or a user document
    const userRole = localStorage.getItem("userRole") || "student";
    
    if (userRole === "admin") {
      router.replace("/dashboard/admin");
    } else if (userRole === "teacher") {
      router.replace("/dashboard/teacher");
    } else {
      router.replace("/dashboard/student");
    }
  }, [router]);

  return (
    <div className="flex-1 flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-neon-cyan border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-400 font-mono animate-pulse">Verifying Credentials...</p>
      </div>
    </div>
  );
}
