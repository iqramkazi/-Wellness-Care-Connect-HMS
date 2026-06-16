export const dynamic = "force-dynamic";

import { db } from "@/lib/prisma";
import { format } from "date-fns";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default async function PrescriptionsPage() {
  const prescriptions = await db.prescription.findMany({
    include: { patient: true, doctor: true, appointment: true },
    orderBy: { dateIssued: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Prescriptions</h1>
        <Button asChild>
          <Link href="/prescriptions/new"><Plus className="mr-2 h-4 w-4" /> Write Prescription</Link>
        </Button>
      </div>

      {prescriptions.length === 0 ? (
        <div className="bg-white rounded-xl p-8 text-center text-gray-400">
          No prescriptions found
        </div>
      ) : (
        <div className="space-y-4">
          {prescriptions.map((rx: any) => (
            <div key={rx.id} className="bg-white rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-semibold">
                    {rx.patient.first_name} {rx.patient.last_name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    Prescribed by Dr. {rx.doctor.first_name} {rx.doctor.last_name}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-gray-400">
                    {format(rx.dateIssued, "MMM dd, yyyy")}
                  </span>
                  {rx.duration && (
                    <p className="text-xs text-blue-600">Duration: {rx.duration}</p>
                  )}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                <p className="text-xs font-medium text-gray-500 uppercase">Medications</p>
                <pre className="text-sm whitespace-pre-wrap font-sans">{rx.medicationList}</pre>
              </div>

              {rx.dosage && (
                <p className="text-sm mt-2">
                  <span className="text-gray-500">Dosage:</span> {rx.dosage}
                </p>
              )}
              {rx.notes && (
                <p className="text-sm mt-1">
                  <span className="text-gray-500">Notes:</span> {rx.notes}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
