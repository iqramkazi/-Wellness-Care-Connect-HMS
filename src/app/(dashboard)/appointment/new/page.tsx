"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useRouter } from "next/navigation";

export default function NewAppointment() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [patients, setPatients] = useState<any[]>([]);
  const [me, setMe] = useState<any>(null);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/doctors").then((r) => r.json()).then((d) => setDoctors(d.doctors || []));
    fetch("/api/patients").then((r) => r.json()).then((d) => setPatients(d.patients || []));
    fetch("/api/me").then((r) => r.json()).then((d) => setMe(d));
  }, []);

  const isPatient = me?.role === "patient";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const formData = new FormData(e.currentTarget);

    const patientId = isPatient ? me.patientId : Number(formData.get("patientId"));

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId,
          doctorId: Number(formData.get("doctorId")),
          date: formData.get("date"),
          time: formData.get("time"),
          type: formData.get("type"),
          note: formData.get("note"),
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setSuccess(true);
      } else {
        setError(data.error || "Failed to book appointment");
      }
    } catch (err) {
      console.error("Failed:", err);
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="flex items-center justify-center h-96">
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-semibold text-green-600">Appointment Booked!</h2>
          <p className="text-gray-500 mt-2">Your appointment has been scheduled successfully.</p>
          <div className="flex gap-3 mt-4 justify-center">
            <Button onClick={() => router.push(isPatient ? "/my-appointments" : "/record/appointments")}>
              View Appointments
            </Button>
            <Button variant="outline" onClick={() => setSuccess(false)}>Book Another</Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Book New Appointment</h1>
      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          {isPatient ? (
            <div className="bg-blue-50 rounded-lg p-3">
              <p className="text-sm text-blue-700">Booking as: <strong>{me.name}</strong></p>
            </div>
          ) : (
            <div>
              <Label htmlFor="patientId">Patient *</Label>
              <select name="patientId" id="patientId" required className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm">
                <option value="">Select Patient</option>
                {patients.map((p: any) => (
                  <option key={p.id} value={p.id}>{p.first_name} {p.last_name}</option>
                ))}
              </select>
            </div>
          )}

          <div>
            <Label htmlFor="doctorId">Doctor *</Label>
            <select name="doctorId" id="doctorId" required className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm">
              <option value="">Select Doctor</option>
              {doctors.map((d: any) => (
                <option key={d.id} value={d.id}>Dr. {d.first_name} {d.last_name} - {d.specialization}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="date">Date *</Label>
              <Input type="date" id="date" name="date" required />
            </div>
            <div>
              <Label htmlFor="time">Time *</Label>
              <Input type="time" id="time" name="time" required />
            </div>
          </div>

          <div>
            <Label htmlFor="type">Appointment Type *</Label>
            <select name="type" id="type" required className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm">
              <option value="GENERAL">General</option>
              <option value="SPECIALIST">Specialist</option>
              <option value="EMERGENCY">Emergency</option>
              <option value="FOLLOW_UP">Follow Up</option>
            </select>
          </div>

          <div>
            <Label htmlFor="note">Notes</Label>
            <Textarea id="note" name="note" rows={3} placeholder="Describe your symptoms or reason for visit..." />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Booking..." : "Book Appointment"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
