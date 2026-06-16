import { redirect } from "next/navigation";
import { detectRole, AppRole } from "./detect-role";

export async function requireRole(allowedRoles: AppRole[]) {
  const { role, userId } = await detectRole();

  if (!userId) redirect("/sign-in");

  if (!allowedRoles.includes(role)) {
    // Redirect based on actual role
    if (role === "admin") redirect("/dashboard");
    if (role === "doctor") redirect("/doctor");
    if (role === "patient") redirect("/patient/self");
    redirect("/patient/registration");
  }

  return { role, userId };
}
