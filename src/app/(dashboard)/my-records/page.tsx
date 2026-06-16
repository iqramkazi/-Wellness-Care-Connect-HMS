export const dynamic = "force-dynamic";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { format } from "date-fns";

export default async function MyRecords() {
  const { userId } = await auth();
  const patient = await db.patient.findUnique({ where: { userID: userId! } });

  if (!patient) {
    return (
      <div className="text-center py-16">
        <h2 className="text-xl text-gray-500">Please register as a patient first</h2>
      </div>
    );
  }

  const records = await db.medicalRecord.findMany({
    where: { patientID: patient.id },
    include: { doctor: true, vitalSigns: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Medical History</h1>

      {records.length === 0 ? (
        <div className="bg-white rounded-xl p-8 text-center text-gray-400">No medical records found</div>
      ) : (
        <div className="space-y-4">
          {records.map((record: any) => (
            <div key={record.id} className="bg-white rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-blue-600">{record.diagnosis}</h3>
                <span className="text-xs text-gray-400">{format(record.createdAt, "MMM dd, yyyy")}</span>
              </div>
              <p className="text-sm"><span className="text-gray-500">Treatment:</span> {record.treatment}</p>
              {record.notes && <p className="text-sm"><span className="text-gray-500">Notes:</span> {record.notes}</p>}
              {record.lab_test && <p className="text-sm"><span className="text-gray-500">Lab Test:</span> {record.lab_test}</p>}
              {record.lab_result && <p className="text-sm"><span className="text-gray-500">Lab Result:</span> {record.lab_result}</p>}
              <p className="text-xs text-gray-400">By Dr. {record.doctor.first_name} {record.doctor.last_name}</p>
              {record.vitalSigns.length > 0 && (
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs font-medium text-gray-500 mb-1">Vital Signs</p>
                  <div className="flex flex-wrap gap-3 text-xs">
                    <span>BP: {record.vitalSigns[0].blood_pressure}</span>
                    <span>HR: {record.vitalSigns[0].heart_rate}</span>
                    <span>Temp: {record.vitalSigns[0].temperature}</span>
                    <span>Weight: {record.vitalSigns[0].weight}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
