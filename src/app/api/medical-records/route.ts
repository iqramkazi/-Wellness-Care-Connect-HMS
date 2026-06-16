import { db } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

export async function POST(request: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();

    const record = await db.medicalRecord.create({
      data: {
        patientID: body.patientId,
        doctorID: body.doctorId,
        appointmentID: body.appointmentId || null,
        diagnosis: body.diagnosis,
        treatment: body.treatment,
        notes: body.notes || null,
        lab_test: body.lab_test || null,
        lab_result: body.lab_result || null,
      },
    });

    return NextResponse.json({ success: true, data: record });
  } catch (error) {
    console.error("Error creating medical record:", error);
    return NextResponse.json(
      { error: "Failed to create record" },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const patientId = searchParams.get("patientId");

    const where = patientId ? { patientID: parseInt(patientId) } : {};

    const records = await db.medicalRecord.findMany({
      where,
      include: { doctor: true, patient: true, vitalSigns: true },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ records });
  } catch (error) {
    console.error("Error fetching medical records:", error);
    return NextResponse.json({ records: [] });
  }
}
