import { db } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const patients = await db.patient.findMany({
      orderBy: { id: "desc" },
      take: 100,
    });
    return NextResponse.json({ patients });
  } catch (error) {
    console.error("Error fetching patients:", error);
    return NextResponse.json({ patients: [] });
  }
}
