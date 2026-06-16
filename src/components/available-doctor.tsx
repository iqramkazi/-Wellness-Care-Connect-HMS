import { ProfileImage } from "./profile-image";

interface Doctor {
  id: number;
  first_name: string;
  last_name: string;
  specialization: string;
  img?: string | null;
  colorCode?: string | null;
}

export function AvailableDoctors({ data }: { data: Doctor[] }) {
  return (
    <div className="bg-white rounded-xl p-4">
      <h2 className="text-lg font-semibold mb-4">Available Doctors</h2>
      <div className="space-y-4">
        {data?.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-4">
            No doctors available
          </p>
        )}
        {data?.map((doctor) => (
          <div key={doctor.id} className="flex items-center gap-3">
            <ProfileImage
              url={doctor.img}
              name={`${doctor.first_name} ${doctor.last_name}`}
              className="h-10 w-10"
              bgColor={doctor.colorCode}
              textClassName="text-sm"
            />
            <div>
              <p className="text-sm font-medium">
                Dr. {doctor.first_name} {doctor.last_name}
              </p>
              <p className="text-xs text-gray-500">{doctor.specialization}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
