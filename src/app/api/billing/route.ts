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

    const total = body.items.reduce(
      (sum: number, item: any) => sum + item.amount,
      0
    );
    const discount = body.discount || 0;
    const tax = body.tax || 0;
    const grandTotal = total - discount + tax;

    const bill = await db.patientBill.create({
      data: {
        patientID: body.patientId,
        appointmentID: body.appointmentId || null,
        items: body.items,
        total,
        discount,
        tax,
        grandTotal,
        status: "UNPAID",
      },
    });

    return NextResponse.json({ success: true, data: bill });
  } catch (error) {
    console.error("Error creating bill:", error);
    return NextResponse.json(
      { error: "Failed to create bill" },
      { status: 500 }
    );
  }
}
