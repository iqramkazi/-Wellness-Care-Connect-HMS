"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Check, X } from "lucide-react";

export function AppointmentActions({
  id,
  status,
}: {
  id: number;
  status: string;
}) {
  const [loading, setLoading] = useState("");
  const router = useRouter();

  async function updateStatus(newStatus: string) {
    setLoading(newStatus);
    try {
      await fetch(`/api/appointments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      router.refresh();
    } catch (error) {
      console.error("Failed to update:", error);
    } finally {
      setLoading("");
    }
  }

  if (status === "COMPLETED" || status === "CANCELLED") return null;

  return (
    <div className="flex gap-1">
      <Button
        size="sm"
        variant="ghost"
        className="h-7 px-2 text-green-600 hover:text-green-700 hover:bg-green-50"
        onClick={() => updateStatus("COMPLETED")}
        disabled={!!loading}
      >
        <Check className="h-4 w-4" />
      </Button>
      <Button
        size="sm"
        variant="ghost"
        className="h-7 px-2 text-red-600 hover:text-red-700 hover:bg-red-50"
        onClick={() => updateStatus("CANCELLED")}
        disabled={!!loading}
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
}
