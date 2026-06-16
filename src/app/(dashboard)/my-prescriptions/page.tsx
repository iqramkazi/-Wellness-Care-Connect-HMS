export const dynamic = "force-dynamic";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { format } from "date-fns";

export default async function MyPrescriptions() {
  const { userId } = await auth();
  const patient = await db.patient.findUnique({ where: { userID: userId! } });

  if (!patient) {
    return (
      <div className="text-center py-16">
        <h2 className="text-xl text-gray-500">Please register as a patient first</h2>
      </div>
    );
  }

  const prescriptions = await db.prescription.findMany({
    where: { patientID: patient.id },
    include: { doctor: true },
    orderBy: { dateIssued: "desc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Prescriptions</h1>

      {prescriptions.length === 0 ? (
        <div className="bg-white rounded-xl p-8 text-center text-gray-400">No prescriptions found</div>
      ) : (
        <div className="space-y-4">
          {prescriptions.map((rx: any) => (
            <div key={rx.id} className="bg-white rounded-xl p-5">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="font-semibold">Dr. {rx.doctor.first_name} {rx.doctor.last_name}</p>
                  <p className="text-xs text-gray-500">{rx.doctor.specialization}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-gray-400">{format(rx.dateIssued, "MMM dd, yyyy")}</span>
                  {rx.duration && <p className="text-xs text-blue-600">Duration: {rx.duration}</p>}
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs font-medium text-gray-500 uppercase mb-2">Medications</p>
                <pre className="text-sm whitespace-pre-wrap font-sans">{rx.medicationList}</pre>
              </div>
              {rx.dosage && <p className="text-sm mt-2"><span className="text-gray-500">Dosage:</span> {rx.dosage}</p>}
              {rx.notes && <p className="text-sm mt-1"><span className="text-gray-500">Notes:</span> {rx.notes}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
