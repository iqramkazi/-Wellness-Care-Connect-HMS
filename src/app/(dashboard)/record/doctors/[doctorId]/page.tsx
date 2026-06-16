import { getDoctorById } from "@/utils/services/doctor";
import { ProfileImage } from "@/components/profile-image";
import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

interface PageProps {
  params: Promise<{ doctorId: string }>;
}

export default async function DoctorProfile(props: PageProps) {
  const params = await props.params;
  const { doctor, avgRating } = await getDoctorById(params.doctorId);

  if (!doctor) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-gray-500 text-xl">Doctor not found</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <div className="w-full lg:w-1/3">
        <Card className="p-6 text-center">
          <ProfileImage
            url={doctor.img}
            name={`${doctor.first_name} ${doctor.last_name}`}
            className="h-24 w-24 mx-auto"
            bgColor={doctor.colorCode}
            textClassName="text-3xl"
          />
          <h1 className="text-2xl font-bold mt-4">
            Dr. {doctor.first_name} {doctor.last_name}
          </h1>
          <p className="text-gray-500">{doctor.specialization}</p>
          <div className="flex items-center justify-center gap-1 mt-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={16}
                className={
                  i < Math.round(avgRating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }
              />
            ))}
            <span className="text-sm text-gray-500 ml-1">
              ({avgRating.toFixed(1)})
            </span>
          </div>
          <div className="mt-4 space-y-2 text-sm text-left">
            <p>
              <span className="text-gray-500">Department:</span>{" "}
              {doctor.department}
            </p>
            <p>
              <span className="text-gray-500">Designation:</span>{" "}
              {doctor.designation}
            </p>
            <p>
              <span className="text-gray-500">License:</span>{" "}
              {doctor.licenseNumber}
            </p>
            <p>
              <span className="text-gray-500">Phone:</span> {doctor.phone}
            </p>
            <p>
              <span className="text-gray-500">Email:</span> {doctor.email}
            </p>
            <p>
              <span className="text-gray-500">Status:</span> {doctor.status}
            </p>
          </div>
          {doctor.bio && (
            <p className="mt-4 text-sm text-gray-600 text-left">
              {doctor.bio}
            </p>
          )}
        </Card>
      </div>

      <div className="w-full lg:w-2/3 space-y-6">
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Recent Appointments</h2>
          {doctor.appointments.length === 0 ? (
            <p className="text-gray-400 text-center py-4">
              No appointments yet
            </p>
          ) : (
            <div className="space-y-3">
              {doctor.appointments.map((apt: any) => (
                <div
                  key={apt.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="font-medium">
                      {apt.patient.first_name} {apt.patient.last_name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {apt.type} - {apt.time}
                    </p>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700">
                    {apt.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Reviews</h2>
          {doctor.ratings.length === 0 ? (
            <p className="text-gray-400 text-center py-4">No reviews yet</p>
          ) : (
            <div className="space-y-3">
              {doctor.ratings.map((r: any) => (
                <div key={r.id} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-1 mb-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        className={
                          i < r.rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }
                      />
                    ))}
                  </div>
                  <p className="text-sm">{r.comment || "No comment"}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    By {r.patient.first_name} {r.patient.last_name}
                  </p>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
