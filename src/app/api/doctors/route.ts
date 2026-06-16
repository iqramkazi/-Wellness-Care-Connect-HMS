import { db } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

export async function GET() {
  try {
    const doctors = await db.doctor.findMany({
      where: { status: "ACTIVE" },
      orderBy: { id: "desc" },
    });
    return NextResponse.json({ doctors });
  } catch (error) {
    console.error("Error fetching doctors:", error);
    return NextResponse.json({ doctors: [] });
  }
}

export async function POST(request: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const colors = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899", "#06b6d4"];
    const colorCode = colors[Math.floor(Math.random() * colors.length)];

    const doctor = await db.doctor.create({
      data: {
        first_name: body.first_name,
        last_name: body.last_name,
        email: body.email,
        phone: body.phone,
        specialization: body.specialization,
        licenseNumber: body.licenseNumber,
        department: body.department,
        designation: body.designation,
        type: body.type || "FULL",
        status: "ACTIVE",
        bio: body.bio || null,
        address: body.address || null,
        userID: `doctor_unlinked_${Date.now()}`,  // Will be auto-linked when doctor logs in with same email
        colorCode,
      },
    });

    return NextResponse.json({ success: true, data: doctor });
  } catch (error) {
    console.error("Error creating doctor:", error);
    return NextResponse.json({ error: "Failed to create doctor" }, { status: 500 });
  }
}
