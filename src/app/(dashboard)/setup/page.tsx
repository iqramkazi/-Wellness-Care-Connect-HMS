"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import { Shield } from "lucide-react";

export default function SetupPage() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [me, setMe] = useState<any>(null);
  const [adminCount, setAdminCount] = useState(0);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/me").then((r) => r.json()).then(setMe);
    fetch("/api/setup-admin").then((r) => r.json()).then((d) => setAdminCount(d.adminCount || 0));
  }, []);

  async function makeAdmin() {
    if (!me?.userId) return;
    setLoading(true);
    try {
      await fetch("/api/setup-admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adminIds: [me.userId] }),
      });
      setDone(true);
    } catch (error) {
      console.error("Failed:", error);
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="flex items-center justify-center h-96">
        <Card className="p-8 text-center">
          <Shield className="h-12 w-12 text-purple-600 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-green-600">Admin Account Created!</h2>
          <p className="text-gray-500 mt-2">Refresh the page to see admin dashboard.</p>
          <Button className="mt-4" onClick={() => router.push("/dashboard")}>Go to Dashboard</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-20">
      <Card className="p-8 text-center">
        <Shield className="h-16 w-16 text-purple-600 mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-2">Admin Setup</h1>
        <p className="text-gray-500 mb-2">Current admins: {adminCount}/2</p>

        {me?.userId && (
          <p className="text-xs text-gray-400 mb-4 break-all">Your Clerk ID: {me.userId}</p>
        )}

        {me?.role === "admin" ? (
          <p className="text-green-600 font-medium">You are already an admin!</p>
        ) : adminCount >= 2 ? (
          <p className="text-red-500">Maximum 2 admins allowed. Setup complete.</p>
        ) : (
          <>
            <p className="text-gray-500 mb-6">Click below to make yourself an admin ({2 - adminCount} slots remaining)</p>
            <Button onClick={makeAdmin} disabled={loading} className="w-full">
              {loading ? "Setting up..." : "Make Me Admin"}
            </Button>
          </>
        )}
      </Card>
    </div>
  );
}
