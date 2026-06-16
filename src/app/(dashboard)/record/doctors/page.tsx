export const dynamic = "force-dynamic";

import { getAllDoctors } from "@/utils/services/admin";
import { ProfileImage } from "@/components/profile-image";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default async function DoctorsPage() {
  const { doctors } = await getAllDoctors();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Doctors</h1>
        <Button asChild>
          <Link href="/record/doctors/new"><Plus className="mr-2 h-4 w-4"/> Add Doctor</Link>
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {doctors.length === 0 && (
          <div className="col-span-full text-center py-8 text-gray-400 bg-white rounded-xl">
            No doctors found
          </div>
        )}
        {doctors.map((doctor: any) => (
          <Link key={doctor.id} href={`/record/doctors/${doctor.userID}`}>
            <div className="bg-white rounded-xl p-4 hover:shadow-md transition">
              <div className="flex items-center gap-3 mb-3">
                <ProfileImage
                  url={doctor.img}
                  name={`${doctor.first_name} ${doctor.last_name}`}
                  className="h-12 w-12"
                  bgColor={doctor.colorCode}
                  textClassName="text-lg"
                />
                <div>
                  <h3 className="font-semibold">
                    Dr. {doctor.first_name} {doctor.last_name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {doctor.specialization}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span>{doctor.department}</span>
                <span
                  className={cn(
                    "px-2 py-1 rounded-full font-medium",
                    doctor.status === "ACTIVE"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-700"
                  )}
                >
                  {doctor.status}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
