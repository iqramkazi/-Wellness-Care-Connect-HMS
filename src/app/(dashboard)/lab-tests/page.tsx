export const dynamic = "force-dynamic";

import { db } from "@/lib/prisma";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

export default async function LabTestsPage() {
  const records = await db.medicalRecord.findMany({
    where: {
      lab_test: { not: null },
    },
    include: { patient: true, doctor: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Lab Tests & Results</h1>

      <div className="bg-white rounded-xl p-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-3 font-medium">#</th>
                <th className="pb-3 font-medium">Patient</th>
                <th className="pb-3 font-medium">Doctor</th>
                <th className="pb-3 font-medium">Lab Test</th>
                <th className="pb-3 font-medium">Result</th>
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {records.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-gray-400">
                    No lab tests found
                  </td>
                </tr>
              )}
              {records.map((r: any, i: number) => (
                <tr key={r.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="py-3">{i + 1}</td>
                  <td className="py-3">{r.patient.first_name} {r.patient.last_name}</td>
                  <td className="py-3">Dr. {r.doctor.first_name} {r.doctor.last_name}</td>
                  <td className="py-3">{r.lab_test}</td>
                  <td className="py-3 max-w-xs truncate">{r.lab_result || "Pending"}</td>
                  <td className="py-3">{format(r.createdAt, "MMM dd, yyyy")}</td>
                  <td className="py-3">
                    <span className={cn(
                      "px-2 py-1 rounded-full text-xs font-medium",
                      r.lab_result ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                    )}>
                      {r.lab_result ? "Completed" : "Pending"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
