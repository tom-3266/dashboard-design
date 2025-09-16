"use client";

import { useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

export default function ModePage() {
  const router = useRouter();
  const params = useParams();
  const mode = params?.mode as string;

  useEffect(() => {
    // Redirect to default dashboard for the mode
    if (mode === "admin" || mode === "customer" || mode === "superadmin") {
      router.push(`/${mode}/dashboard`);
    } else {
      router.push("/admin/dashboard");
    }
  }, [router, mode]);

  return (
    <div className="flex h-screen bg-background text-foreground items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Redirecting...</h1>
        <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full mx-auto"></div>
      </div>
    </div>
  );
}