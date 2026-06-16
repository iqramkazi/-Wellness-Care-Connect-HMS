export const dynamic = "force-dynamic";

import { getAllPatients } from "@/utils/services/admin";
import { ProfileImage } from "@/components/profile-image";
import Link from "next/link";

export default async function PatientsPage() {
  const { patients } = await getAllPatients();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Patients</h1>
      <div className="bg-white rounded-xl p-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-3 font-medium">#</th>
                <th className="pb-3 font-medium">Patient</th>
                <th className="pb-3 font-medium">Email</th>
                <th className="pb-3 font-medium">Phone</th>
                <th className="pb-3 font-medium">Gender</th>
                <th className="pb-3 font-medium">Blood Group</th>
                <th className="pb-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {patients.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="py-8 text-center text-gray-400"
                  >
                    No patients found
                  </td>
                </tr>
              )}
              {patients.map((patient: any, index: number) => (
                <tr
                  key={patient.id}
                  className="border-b last:border-0 hover:bg-gray-50"
                >
                  <td className="py-3">{index + 1}</td>
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <ProfileImage
                        url={patient.img}
                        name={`${patient.first_name} ${patient.last_name}`}
                        className="h-8 w-8"
                        bgColor={patient.colorCode}
                        textClassName="text-xs"
                      />
                      <span>
                        {patient.first_name} {patient.last_name}
                      </span>
                    </div>
                  </td>
                  <td className="py-3">{patient.email}</td>
                  <td className="py-3">{patient.phone}</td>
                  <td className="py-3 capitalize">
                    {patient.gender?.toLowerCase()}
                  </td>
                  <td className="py-3">{patient.blood_group || "N/A"}</td>
                  <td className="py-3">
                    <Link
                      href={`/patient/${patient.userID}`}
                      className="text-blue-600 hover:underline text-xs"
                    >
                      View Profile
                    </Link>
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
