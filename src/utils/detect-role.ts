import { db } from "@/lib/prisma";
import { auth, currentUser } from "@clerk/nextjs/server";

export type AppRole = "admin" | "doctor" | "patient" | "unregistered";

export async function detectRole(): Promise<{ role: AppRole; userId: string | null }> {
  const { userId } = await auth();
  if (!userId) return { role: "unregistered", userId: null };

  // Check if user is an admin
  const adminUser = await db.user.findFirst({
    where: { email: userId, role: "ADMIN" },
  });
  if (adminUser) return { role: "admin", userId };

  // Check if user is a doctor (by Clerk userID OR by email)
  const doctor = await db.doctor.findUnique({ where: { userID: userId } });
  if (doctor) return { role: "doctor", userId };

  // Also check doctor by email match
  const user = await currentUser();
  const clerkEmail = user?.emailAddresses?.[0]?.emailAddress;
  if (clerkEmail) {
    const doctorByEmail = await db.doctor.findFirst({
      where: { email: clerkEmail },
    });
    if (doctorByEmail) {
      // Link this Clerk ID to the doctor record for faster future lookups
      await db.doctor.update({
        where: { id: doctorByEmail.id },
        data: { userID: userId },
      });
      return { role: "doctor", userId };
    }
  }

  // Check if user is a patient
  const patient = await db.patient.findUnique({ where: { userID: userId } });
  if (patient) return { role: "patient", userId };

  return { role: "unregistered", userId };
}
