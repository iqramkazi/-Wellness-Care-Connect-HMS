import { db } from "@/lib/prisma";
import { Star } from "lucide-react";

export async function PatientRatingContainer({ id }: { id: string }) {
  const patient = await db.patient.findUnique({
    where: { userID: id },
    select: { id: true },
  });

  if (!patient) {
    return (
      <div className="bg-white rounded-xl p-4">
        <h2 className="text-lg font-semibold">Ratings & Reviews</h2>
        <p className="text-sm text-gray-400 mt-4 text-center">
          No data available
        </p>
      </div>
    );
  }

  const ratings = await db.rating.findMany({
    where: { patientID: patient.id },
    include: { doctor: true },
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  return (
    <div className="bg-white rounded-xl p-4">
      <h2 className="text-lg font-semibold mb-4">Ratings & Reviews</h2>
      {ratings.length === 0 ? (
        <p className="text-sm text-gray-400 text-center py-4">
          No ratings yet
        </p>
      ) : (
        <div className="space-y-3">
          {ratings.map((r: any) => (
            <div key={r.id} className="border-b last:border-0 pb-3">
              <div className="flex items-center gap-1 mb-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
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
                Dr. {r.doctor.first_name} {r.doctor.last_name}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
