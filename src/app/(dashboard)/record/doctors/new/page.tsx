"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useRouter } from "next/navigation";

export default function AddDoctor() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/doctors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name: fd.get("first_name"),
          last_name: fd.get("last_name"),
          email: fd.get("email"),
          phone: fd.get("phone"),
          specialization: fd.get("specialization"),
          licenseNumber: fd.get("licenseNumber"),
          department: fd.get("department"),
          designation: fd.get("designation"),
          type: fd.get("type"),
          bio: fd.get("bio"),
          address: fd.get("address"),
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
          <h2 className="text-2xl font-semibold text-green-600">Doctor Added!</h2>
          <p className="text-gray-500 mt-2">Doctor profile has been created.</p>
          <div className="flex gap-3 mt-4 justify-center">
            <Button onClick={() => router.push("/record/doctors")}>View Doctors</Button>
            <Button variant="outline" onClick={() => setSuccess(false)}>Add Another</Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Add New Doctor</h1>
      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="first_name">First Name *</Label>
              <Input id="first_name" name="first_name" required />
            </div>
            <div>
              <Label htmlFor="last_name">Last Name *</Label>
              <Input id="last_name" name="last_name" required />
            </div>
            <div>
              <Label htmlFor="email">Email *</Label>
              <Input id="email" name="email" type="email" required />
            </div>
            <div>
              <Label htmlFor="phone">Phone *</Label>
              <Input id="phone" name="phone" required />
            </div>
            <div>
              <Label htmlFor="specialization">Specialization *</Label>
              <Input id="specialization" name="specialization" required placeholder="e.g. Cardiology" />
            </div>
            <div>
              <Label htmlFor="licenseNumber">License Number *</Label>
              <Input id="licenseNumber" name="licenseNumber" required placeholder="e.g. MH-CARD-2024-001" />
            </div>
            <div>
              <Label htmlFor="department">Department *</Label>
              <Input id="department" name="department" required placeholder="e.g. Cardiology" />
            </div>
            <div>
              <Label htmlFor="designation">Designation *</Label>
              <Input id="designation" name="designation" required placeholder="e.g. Senior Consultant" />
            </div>
            <div>
              <Label htmlFor="type">Type *</Label>
              <select name="type" id="type" required className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm">
                <option value="FULL">Full Time</option>
                <option value="PART">Part Time</option>
              </select>
            </div>
            <div>
              <Label htmlFor="address">Address</Label>
              <Input id="address" name="address" />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea id="bio" name="bio" rows={3} placeholder="Doctor's background and expertise..." />
            </div>
            <div className="md:col-span-2 bg-blue-50 rounded-lg p-3">
              <p className="text-xs text-blue-700">The doctor can login using the <strong>same email</strong> entered above. When they sign up on the login page with this email, they will automatically see their Doctor Dashboard.</p>
            </div>
          </div>
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Adding..." : "Add Doctor"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
