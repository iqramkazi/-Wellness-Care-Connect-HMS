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

    const prescription = await db.prescription.create({
      data: {
        patientID: body.patientId,
        doctorID: body.doctorId,
        appointmentID: body.appointmentId,
        medicationList: body.medicationList,
        dosage: body.dosage || null,
        duration: body.duration || null,
        notes: body.notes || null,
      },
    });

    return NextResponse.json({ success: true, data: prescription });
  } catch (error) {
    console.error("Error creating prescription:", error);
    return NextResponse.json({ error: "Failed to create prescription" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const prescriptions = await db.prescription.findMany({
      include: { patient: true, doctor: true, appointment: true },
      orderBy: { dateIssued: "desc" },
    });
    return NextResponse.json({ prescriptions });
  } catch (error) {
    console.error("Error fetching prescriptions:", error);
    return NextResponse.json({ prescriptions: [] });
  }
}
