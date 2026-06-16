export const dynamic = "force-dynamic";

import { db } from "@/lib/prisma";
import { format } from "date-fns";

export default async function DiagnosisPage() {
  const records = await db.medicalRecord.findMany({
    include: { patient: true, doctor: true, vitalSigns: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Diagnosis Records</h1>

      {records.length === 0 ? (
        <div className="bg-white rounded-xl p-8 text-center text-gray-400">
          No diagnosis records found
        </div>
      ) : (
        <div className="space-y-4">
          {records.map((record: any) => (
            <div key={record.id} className="bg-white rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-blue-600">{record.diagnosis}</h3>
                  <p className="text-sm text-gray-500">
                    Patient: {record.patient.first_name} {record.patient.last_name}
                  </p>
                </div>
                <span className="text-xs text-gray-400">
                  {format(record.createdAt, "MMM dd, yyyy")}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div>
                  <span className="text-gray-500 font-medium">Treatment:</span>
                  <p>{record.treatment}</p>
                </div>
                {record.notes && (
                  <div>
                    <span className="text-gray-500 font-medium">Notes:</span>
                    <p>{record.notes}</p>
                  </div>
                )}
                {record.lab_test && (
                  <div>
                    <span className="text-gray-500 font-medium">Lab Test:</span>
                    <p>{record.lab_test}</p>
                  </div>
                )}
                {record.lab_result && (
                  <div>
                    <span className="text-gray-500 font-medium">Lab Result:</span>
                    <p>{record.lab_result}</p>
                  </div>
                )}
              </div>

              {record.vitalSigns.length > 0 && (
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs font-medium text-gray-500 mb-2">Vital Signs</p>
                  <div className="flex flex-wrap gap-4 text-xs">
                    <span>BP: {record.vitalSigns[0].blood_pressure}</span>
                    <span>HR: {record.vitalSigns[0].heart_rate}</span>
                    <span>Temp: {record.vitalSigns[0].temperature}</span>
                    <span>Weight: {record.vitalSigns[0].weight}</span>
                    <span>Height: {record.vitalSigns[0].height}</span>
                    {record.vitalSigns[0].oxygen_saturation && (
                      <span>SpO2: {record.vitalSigns[0].oxygen_saturation}</span>
                    )}
                  </div>
                </div>
              )}

              <p className="text-xs text-gray-400">
                By Dr. {record.doctor.first_name} {record.doctor.last_name} ({record.doctor.specialization})
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
