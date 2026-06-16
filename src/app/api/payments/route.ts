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

    const payment = await db.payment.create({
      data: {
        appointmentID: body.appointmentId,
        patientID: body.patientId,
        amount: body.amount,
        method: body.method,
        status: "SUCCESS",
      },
    });

    return NextResponse.json({ success: true, data: payment });
  } catch (error) {
    console.error("Error processing payment:", error);
    return NextResponse.json({ error: "Payment failed" }, { status: 500 });
  }
}
