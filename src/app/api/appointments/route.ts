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

    const existing = await db.appointment.findFirst({
      where: {
        doctorID: body.doctorId,
        date: new Date(body.date),
        time: body.time,
        status: { notIn: ["CANCELLED"] },
      },
    });

    if (existing) {
      return NextResponse.json(
        { error: "This time slot is already booked" },
        { status: 400 }
      );
    }

    const appointment = await db.appointment.create({
      data: {
        patientID: body.patientId,
        doctorID: body.doctorId,
        date: new Date(body.date),
        time: body.time,
        type: body.type || "GENERAL",
        note: body.note || null,
        status: "PENDING",
      },
    });

    return NextResponse.json({ success: true, data: appointment });
  } catch (error) {
    console.error("Appointment creation error:", error);
    return NextResponse.json(
      { error: "Failed to create appointment" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const appointments = await db.appointment.findMany({
      include: { patient: true, doctor: true },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ appointments });
  } catch (error) {
    console.error("Error fetching appointments:", error);
    return NextResponse.json({ appointments: [] });
  }
}
