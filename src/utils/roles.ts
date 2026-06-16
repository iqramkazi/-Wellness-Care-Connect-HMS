import { auth } from "@clerk/nextjs/server";

export type UserRole = "admin" | "doctor" | "patient" | "staff";

export const checkRole = async (role: UserRole) => {
  const { sessionClaims } = await auth();
  return (sessionClaims?.metadata as { role?: string })?.role === role;
};

export const getRole = async () => {
  const { sessionClaims } = await auth();
  return (sessionClaims?.metadata as { role?: string })?.role as
    | UserRole
    | undefined;
};
