export const dynamic = "force-dynamic";

import { getAllStaff } from "@/utils/services/admin";
import { requireRole } from "@/utils/require-role";
import { ProfileImage } from "@/components/profile-image";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default async function StaffPage() {
  await requireRole(["admin"]);

  const { staff } = await getAllStaff();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Staff Members</h1>
        <Button asChild>
          <Link href="/record/staff/new"><Plus className="mr-2 h-4 w-4" /> Add Staff</Link>
        </Button>
      </div>
      <div className="bg-white rounded-xl p-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-3 font-medium">#</th>
                <th className="pb-3 font-medium">Name</th>
                <th className="pb-3 font-medium">Role</th>
                <th className="pb-3 font-medium">Department</th>
                <th className="pb-3 font-medium">Phone</th>
                <th className="pb-3 font-medium">Email</th>
                <th className="pb-3 font-medium">Joining Date</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {staff.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-gray-400">
                    No staff members found
                  </td>
                </tr>
              )}
              {staff.map((s: any, index: number) => (
                <tr key={s.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="py-3">{index + 1}</td>
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <ProfileImage
                        url={s.img}
                        name={`${s.first_name} ${s.last_name}`}
                        className="h-8 w-8"
                        bgColor={s.colorCode}
                        textClassName="text-xs"
                      />
                      <span>{s.first_name} {s.last_name}</span>
                    </div>
                  </td>
                  <td className="py-3">{s.role}</td>
                  <td className="py-3">{s.department}</td>
                  <td className="py-3">{s.phone}</td>
                  <td className="py-3">{s.email}</td>
                  <td className="py-3">{format(s.joining_date, "MMM dd, yyyy")}</td>
                  <td className="py-3">
                    <span className={cn(
                      "px-2 py-1 rounded-full text-xs font-medium",
                      s.status === "ACTIVE" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                    )}>
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
