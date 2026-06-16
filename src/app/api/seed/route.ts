import { db } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

export const dynamic = "force-dynamic";

// Reset database - removes ALL data
export async function DELETE() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await db.rating.deleteMany();
    await db.vitalSigns.deleteMany();
    await db.prescription.deleteMany();
    await db.payment.deleteMany();
    await db.patientBill.deleteMany();
    await db.medicalRecord.deleteMany();
    await db.appointment.deleteMany();
    await db.staff.deleteMany();
    await db.doctor.deleteMany();
    await db.patient.deleteMany();
    await db.auditLog.deleteMany();
    await db.user.deleteMany();

    return NextResponse.json({ success: true, message: "All data cleared! Go to /setup to create admin accounts." });
  } catch (error: any) {
    console.error("Reset error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    message: "Use DELETE to clear data. Use /setup to create admins. Use /admin/reset for UI reset.",
  });
}
