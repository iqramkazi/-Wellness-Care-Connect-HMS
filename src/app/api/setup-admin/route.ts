import { db } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";

export const dynamic = "force-dynamic";

// Seed 2 admin accounts by Clerk User IDs
// Call this once with POST body: { adminIds: ["clerk_id_1", "clerk_id_2"] }
export async function POST(request: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Check that max 2 admins are allowed
    const existingAdmins = await db.user.count({ where: { role: "ADMIN" } });
    if (existingAdmins >= 2) {
      return NextResponse.json({ error: "Maximum of 2 admin accounts allowed" }, { status: 400 });
    }

    const body = await request.json();
    const adminIds: string[] = body.adminIds || [];

    if (adminIds.length === 0) {
      return NextResponse.json({ error: "Provide adminIds array" }, { status: 400 });
    }

    const results = [];
    for (const clerkId of adminIds) {
      // Check if already exists
      const existing = await db.user.findFirst({ where: { email: clerkId, role: "ADMIN" } });
      if (existing) {
        results.push({ clerkId, status: "already exists" });
        continue;
      }

      await db.user.create({
        data: {
          name: `Admin`,
          email: clerkId,  // storing Clerk ID in email field for lookup
          password: "clerk-managed",
          role: "ADMIN",
        },
      });
      results.push({ clerkId, status: "created" });
    }

    return NextResponse.json({ success: true, admins: results });
  } catch (error: any) {
    console.error("Setup admin error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// GET - shows current admins
export async function GET() {
  try {
    const admins = await db.user.findMany({ where: { role: "ADMIN" } });
    return NextResponse.json({
      adminCount: admins.length,
      admins: admins.map((a: any) => ({ id: a.userID, clerkId: a.email })),
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
