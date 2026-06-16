"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useRouter } from "next/navigation";

export default function NewMedicalRecord() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [patients, setPatients] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/doctors").then((r) => r.json()).then((d) => setDoctors(d.doctors || []));
    fetch("/api/patients").then((r) => r.json()).then((d) => setPatients(d.patients || []));
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);

    try {
      // Create medical record
      const recordRes = await fetch("/api/medical-records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId: Number(fd.get("patientId")),
          doctorId: Number(fd.get("doctorId")),
          diagnosis: fd.get("diagnosis"),
          treatment: fd.get("treatment"),
          notes: fd.get("notes"),
          lab_test: fd.get("lab_test"),
          lab_result: fd.get("lab_result"),
        }),
      });

      const recordData = await recordRes.json();

      // Create vital signs if any field is filled
      if (fd.get("blood_pressure") || fd.get("heart_rate")) {
        await fetch("/api/vital-signs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            patientId: Number(fd.get("patientId")),
            medicalRecordId: recordData.data?.id,
            blood_pressure: fd.get("blood_pressure"),
            heart_rate: fd.get("heart_rate"),
            temperature: fd.get("temperature"),
            weight: fd.get("weight"),
            height: fd.get("height"),
            oxygen_saturation: fd.get("oxygen_saturation"),
          }),
        });
      }

      if (recordRes.ok) setSuccess(true);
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
          <h2 className="text-2xl font-semibold text-green-600">Record Created!</h2>
          <p className="text-gray-500 mt-2">Medical record has been saved successfully.</p>
          <div className="flex gap-3 mt-4 justify-center">
            <Button onClick={() => router.push("/diagnosis")}>View Diagnosis</Button>
            <Button variant="outline" onClick={() => { setSuccess(false); }}>Add Another</Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Add Medical Record</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Patient & Doctor</h2>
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
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Diagnosis & Treatment</h2>
          <div className="space-y-4">
            <div>
              <Label htmlFor="diagnosis">Diagnosis *</Label>
              <Input id="diagnosis" name="diagnosis" required placeholder="e.g. Mild Hypertension" />
            </div>
            <div>
              <Label htmlFor="treatment">Treatment *</Label>
              <Textarea id="treatment" name="treatment" required rows={3} placeholder="Treatment plan and medications..." />
            </div>
            <div>
              <Label htmlFor="notes">Clinical Notes</Label>
              <Textarea id="notes" name="notes" rows={2} placeholder="Additional observations..." />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Lab Tests</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="lab_test">Lab Test Ordered</Label>
              <Input id="lab_test" name="lab_test" placeholder="e.g. CBC, Lipid Profile" />
            </div>
            <div>
              <Label htmlFor="lab_result">Lab Result</Label>
              <Input id="lab_result" name="lab_result" placeholder="e.g. Normal range" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Vital Signs</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="blood_pressure">Blood Pressure</Label>
              <Input id="blood_pressure" name="blood_pressure" placeholder="120/80" />
            </div>
            <div>
              <Label htmlFor="heart_rate">Heart Rate</Label>
              <Input id="heart_rate" name="heart_rate" placeholder="72 bpm" />
            </div>
            <div>
              <Label htmlFor="temperature">Temperature</Label>
              <Input id="temperature" name="temperature" placeholder="98.6 F" />
            </div>
            <div>
              <Label htmlFor="weight">Weight</Label>
              <Input id="weight" name="weight" placeholder="70 kg" />
            </div>
            <div>
              <Label htmlFor="height">Height</Label>
              <Input id="height" name="height" placeholder="170 cm" />
            </div>
            <div>
              <Label htmlFor="oxygen_saturation">SpO2</Label>
              <Input id="oxygen_saturation" name="oxygen_saturation" placeholder="98%" />
            </div>
          </div>
        </Card>

        <Button type="submit" disabled={loading} className="w-full">
          {loading ? "Saving..." : "Save Medical Record"}
        </Button>
      </form>
    </div>
  );
}
