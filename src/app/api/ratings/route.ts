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

    const rating = await db.rating.create({
      data: {
        patientID: body.patientId,
        doctorID: body.doctorId,
        rating: body.rating,
        comment: body.comment || null,
      },
    });

    return NextResponse.json({ success: true, data: rating });
  } catch (error) {
    console.error("Error creating rating:", error);
    return NextResponse.json(
      { error: "Failed to create rating" },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const doctorId = searchParams.get("doctorId");

    const where = doctorId ? { doctorID: parseInt(doctorId) } : {};

    const ratings = await db.rating.findMany({
      where,
      include: { patient: true, doctor: true },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ ratings });
  } catch (error) {
    console.error("Error fetching ratings:", error);
    return NextResponse.json({ ratings: [] });
  }
}
