import { db } from "@/lib/prisma";
import { auth, currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) return NextResponse.json({ role: null });

    // Check admin
    const adminUser = await db.user.findFirst({
      where: { email: userId, role: "ADMIN" },
    });
    if (adminUser) return NextResponse.json({ role: "admin", userId });

    // Check doctor by Clerk ID
    let doctor = await db.doctor.findUnique({ where: { userID: userId } });

    // Also check doctor by email
    if (!doctor) {
      const user = await currentUser();
      const clerkEmail = user?.emailAddresses?.[0]?.emailAddress;
      if (clerkEmail) {
        doctor = await db.doctor.findFirst({ where: { email: clerkEmail } });
      }
    }

    if (doctor) {
      return NextResponse.json({
        role: "doctor",
        userId,
        doctorId: doctor.id,
        name: `Dr. ${doctor.first_name} ${doctor.last_name}`,
      });
    }

    // Check patient
    const patient = await db.patient.findUnique({ where: { userID: userId } });
    if (patient) {
      return NextResponse.json({
        role: "patient",
        userId,
        patientId: patient.id,
        name: `${patient.first_name} ${patient.last_name}`,
      });
    }

    return NextResponse.json({ role: "unregistered", userId });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ role: "unregistered" });
  }
}
