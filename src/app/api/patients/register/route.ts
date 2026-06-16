import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const colors = [
      "#3b82f6",
      "#ef4444",
      "#10b981",
      "#f59e0b",
      "#8b5cf6",
      "#ec4899",
      "#06b6d4",
    ];
    const colorCode = colors[Math.floor(Math.random() * colors.length)];

    const patient = await db.patient.upsert({
      where: { userID: userId },
      update: {
        first_name: body.first_name,
        last_name: body.last_name,
        email: body.email,
        phone: body.phone,
        date_of_birth: new Date(body.date_of_birth),
        gender: body.gender,
        address: body.address || null,
        marital_status: body.marital_status || null,
        blood_group: body.blood_group || null,
        emergency_contact_name: body.emergency_contact_name || null,
        emergency_contact_number: body.emergency_contact_number || null,
        medicalHistory: body.medicalHistory || null,
      },
      create: {
        userID: userId,
        first_name: body.first_name,
        last_name: body.last_name,
        email: body.email,
        phone: body.phone,
        date_of_birth: new Date(body.date_of_birth),
        gender: body.gender,
        address: body.address || null,
        marital_status: body.marital_status || null,
        blood_group: body.blood_group || null,
        emergency_contact_name: body.emergency_contact_name || null,
        emergency_contact_number: body.emergency_contact_number || null,
        medicalHistory: body.medicalHistory || null,
        colorCode,
      },
    });

    return NextResponse.json({ success: true, data: patient });
  } catch (error) {
    console.error("Patient registration error:", error);
    return NextResponse.json(
      { error: "Registration failed" },
      { status: 500 }
    );
  }
}
