"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";

export default function ResetPage() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const router = useRouter();

  async function handleReset() {
    if (!confirm("Are you sure? This will delete ALL data from the database!")) return;
    setLoading(true);
    try {
      await fetch("/api/seed", { method: "DELETE" });
      setDone(true);
    } catch (error) {
      console.error("Reset failed:", error);
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="flex items-center justify-center h-96">
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-semibold text-green-600">Database Cleared!</h2>
          <p className="text-gray-500 mt-2">All data has been removed. You can now start fresh.</p>
          <p className="text-sm text-gray-400 mt-2">Sign out and sign in again to start as Admin.</p>
          <Button className="mt-4" onClick={() => router.push("/dashboard")}>Go to Dashboard</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-20">
      <Card className="p-8 text-center">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Reset Database</h1>
        <p className="text-gray-500 mb-6">This will delete ALL patients, doctors, staff, appointments, records, bills, payments, and ratings.</p>
        <Button variant="destructive" onClick={handleReset} disabled={loading} className="w-full">
          {loading ? "Clearing..." : "Clear All Data"}
        </Button>
      </Card>
    </div>
  );
}
