import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { detectRole } from "@/utils/detect-role";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const { role } = await detectRole();

  if (role === "admin") redirect("/dashboard");
  if (role === "doctor") redirect("/doctor");
  if (role === "patient") redirect("/patient/self");

  // Unregistered user → go to patient registration
  redirect("/patient/registration");
}
