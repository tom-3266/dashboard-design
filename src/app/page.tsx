"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to default admin dashboard
    router.push("/admin/dashboard");
  }, [router]);

  return (
    <div className="flex h-screen bg-background text-foreground items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Loading Dashboard...</h1>
        <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full mx-auto"></div>
      </div>
    </div>
  );
}