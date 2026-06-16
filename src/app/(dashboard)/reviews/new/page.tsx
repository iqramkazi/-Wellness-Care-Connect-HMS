"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";
import { useRouter } from "next/navigation";

export default function NewReview() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [patients, setPatients] = useState<any[]>([]);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  useEffect(() => {
    fetch("/api/doctors").then((r) => r.json()).then((d) => setDoctors(d.doctors || []));
    fetch("/api/patients").then((r) => r.json()).then((d) => setPatients(d.patients || []));
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (rating === 0) return alert("Please select a rating");
    setLoading(true);
    const formData = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/ratings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId: Number(formData.get("patientId")),
          doctorId: Number(formData.get("doctorId")),
          rating,
          comment: formData.get("comment"),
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
          <div className="flex justify-center mb-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={32} className={i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} />
            ))}
          </div>
          <h2 className="text-2xl font-semibold text-green-600">Review Submitted!</h2>
          <p className="text-gray-500 mt-2">Thank you for your feedback.</p>
          <Button className="mt-4" onClick={() => router.push("/dashboard")}>Back to Dashboard</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Write a Review</h1>
      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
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
                <option key={d.id} value={d.id}>Dr. {d.first_name} {d.last_name} - {d.specialization}</option>
              ))}
            </select>
          </div>

          <div>
            <Label>Rating *</Label>
            <div className="flex gap-1 mt-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setRating(i + 1)}
                  onMouseEnter={() => setHoverRating(i + 1)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="focus:outline-none"
                >
                  <Star
                    size={36}
                    className={
                      i < (hoverRating || rating)
                        ? "fill-yellow-400 text-yellow-400 transition-colors"
                        : "text-gray-300 transition-colors"
                    }
                  />
                </button>
              ))}
              <span className="ml-3 text-lg text-gray-500 self-center">
                {rating > 0 ? `${rating}/5` : ""}
              </span>
            </div>
          </div>

          <div>
            <Label htmlFor="comment">Comment</Label>
            <Textarea id="comment" name="comment" rows={4} placeholder="Share your experience..." />
          </div>

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Submitting..." : "Submit Review"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
