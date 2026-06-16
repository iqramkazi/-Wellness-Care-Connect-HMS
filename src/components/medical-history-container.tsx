import { getPatientMedicalHistory } from "@/utils/services/patient";
import { format } from "date-fns";

export async function MedicalHistoryContainer({
  patientId,
}: {
  patientId: string;
}) {
  const records = await getPatientMedicalHistory(patientId);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Medical History</h2>
      {records.length === 0 ? (
        <div className="bg-white rounded-xl p-8 text-center text-gray-400">
          No medical records found
        </div>
      ) : (
        <div className="space-y-4">
          {records.map((record: any) => (
            <div key={record.id} className="bg-white rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-blue-600">
                  {record.diagnosis}
                </h3>
                <span className="text-xs text-gray-400">
                  {format(record.createdAt, "MMM dd, yyyy")}
                </span>
              </div>
              <p className="text-sm">
                <span className="text-gray-500">Treatment:</span>{" "}
                {record.treatment}
              </p>
              {record.notes && (
                <p className="text-sm">
                  <span className="text-gray-500">Notes:</span> {record.notes}
                </p>
              )}
              {record.lab_test && (
                <p className="text-sm">
                  <span className="text-gray-500">Lab Test:</span>{" "}
                  {record.lab_test}
                </p>
              )}
              {record.lab_result && (
                <p className="text-sm">
                  <span className="text-gray-500">Lab Result:</span>{" "}
                  {record.lab_result}
                </p>
              )}
              <p className="text-xs text-gray-400">
                By Dr. {record.doctor.first_name} {record.doctor.last_name}
              </p>
              {record.vitalSigns.length > 0 && (
                <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs font-medium text-gray-500 mb-1">
                    Vital Signs
                  </p>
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
