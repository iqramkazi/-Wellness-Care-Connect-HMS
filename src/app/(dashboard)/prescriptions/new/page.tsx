"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useRouter } from "next/navigation";

export default function NewPrescription() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [patients, setPatients] = useState<any[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/doctors").then((r) => r.json()).then((d) => setDoctors(d.doctors || []));
    fetch("/api/patients").then((r) => r.json()).then((d) => setPatients(d.patients || []));
    fetch("/api/appointments").then((r) => r.json()).then((d) => setAppointments(d.appointments || []));
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/prescriptions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId: Number(fd.get("patientId")),
          doctorId: Number(fd.get("doctorId")),
          appointmentId: Number(fd.get("appointmentId")) || undefined,
          medicationList: fd.get("medicationList"),
          dosage: fd.get("dosage"),
          duration: fd.get("duration"),
          notes: fd.get("notes"),
        }),
      });

      if (res.ok) setSuccess(true);
    } catch (error) {
      console.error("Failed:", error);
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="flex items-center justify-center h-96">
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-semibold text-green-600">Prescription Created!</h2>
          <p className="text-gray-500 mt-2">Prescription has been saved successfully.</p>
          <div className="flex gap-3 mt-4 justify-center">
            <Button onClick={() => router.push("/prescriptions")}>View All</Button>
            <Button variant="outline" onClick={() => setSuccess(false)}>Write Another</Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Write Prescription</h1>
      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="patientId">Patient *</Label>
              <select name="patientId" id="patientId" required className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm">
                <option value="">Select Patient</option>
                {patients.map((p: any) => (
                  <option key={p.id} value={p.id}>{p.first_name} {p.last_name}</option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="doctorId">Doctor *</Label>
              <select name="doctorId" id="doctorId" required className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm">
                <option value="">Select Doctor</option>
                {doctors.map((d: any) => (
                  <option key={d.id} value={d.id}>Dr. {d.first_name} {d.last_name}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <Label htmlFor="appointmentId">Related Appointment (Optional)</Label>
            <select name="appointmentId" id="appointmentId" className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm">
              <option value="">Select Appointment</option>
              {appointments.map((a: any) => (
                <option key={a.id} value={a.id}>
                  {a.patient?.first_name} {a.patient?.last_name} - {a.date?.slice(0, 10)} ({a.status})
                </option>
              ))}
            </select>
          </div>

          <div>
            <Label htmlFor="medicationList">Medications *</Label>
            <Textarea
              id="medicationList"
              name="medicationList"
              required
              rows={5}
              placeholder={"1. Amlodipine 5mg - Once daily morning\n2. Paracetamol 500mg - As needed\n3. Vitamin D3 - Once weekly"}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="dosage">Dosage Instructions</Label>
              <Input id="dosage" name="dosage" placeholder="As prescribed" />
            </div>
            <div>
              <Label htmlFor="duration">Duration</Label>
              <Input id="duration" name="duration" placeholder="e.g. 30 days" />
            </div>
          </div>

          <div>
            <Label htmlFor="notes">Additional Notes</Label>
            <Textarea id="notes" name="notes" rows={2} placeholder="Follow-up instructions, warnings..." />
          </div>

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Saving..." : "Save Prescription"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
