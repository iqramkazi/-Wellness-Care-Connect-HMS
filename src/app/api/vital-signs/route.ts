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

    const vitals = await db.vitalSigns.create({
      data: {
        patientID: body.patientId,
        medicalRecordID: body.medicalRecordId || null,
        blood_pressure: body.blood_pressure || "",
        heart_rate: body.heart_rate || "",
        temperature: body.temperature || "",
        weight: body.weight || "",
        height: body.height || "",
        respiratory_rate: body.respiratory_rate || null,
        oxygen_saturation: body.oxygen_saturation || null,
      },
    });

    return NextResponse.json({ success: true, data: vitals });
  } catch (error) {
    console.error("Error creating vital signs:", error);
    return NextResponse.json(
      { error: "Failed to create vital signs" },
      { status: 500 }
    );
  }
}
