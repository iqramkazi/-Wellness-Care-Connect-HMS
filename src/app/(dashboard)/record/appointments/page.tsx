export const dynamic = "force-dynamic";

import { getAllAppointments } from "@/utils/services/admin";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { AppointmentActions } from "@/components/appointment-actions";

const statusColors: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-700",
  SCHEDULED: "bg-blue-100 text-blue-700",
  COMPLETED: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-700",
};

export default async function AppointmentsPage() {
  const { appointments } = await getAllAppointments();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Appointments</h1>
        <Button asChild>
          <Link href="/appointment/new">
            <Plus className="mr-2 h-4 w-4" /> New Appointment
          </Link>
        </Button>
      </div>

      <div className="bg-white rounded-xl p-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-3 font-medium">#</th>
                <th className="pb-3 font-medium">Patient</th>
                <th className="pb-3 font-medium">Doctor</th>
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Time</th>
                <th className="pb-3 font-medium">Type</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="py-8 text-center text-gray-400"
                  >
                    No appointments found
                  </td>
                </tr>
              )}
              {appointments.map((apt: any, index: number) => (
                <tr
                  key={apt.id}
                  className="border-b last:border-0 hover:bg-gray-50"
                >
                  <td className="py-3">{index + 1}</td>
                  <td className="py-3">
                    {apt.patient.first_name} {apt.patient.last_name}
                  </td>
                  <td className="py-3">
                    Dr. {apt.doctor.first_name} {apt.doctor.last_name}
                  </td>
                  <td className="py-3">
                    {format(new Date(apt.date), "MMM dd, yyyy")}
                  </td>
                  <td className="py-3">{apt.time}</td>
                  <td className="py-3 capitalize">
                    {apt.type.toLowerCase().replace("_", " ")}
                  </td>
                  <td className="py-3">
                    <span
                      className={cn(
                        "px-2 py-1 rounded-full text-xs font-medium",
                        statusColors[apt.status]
                      )}
                    >
                      {apt.status}
                    </span>
                  </td>
                  <td className="py-3">
                    <AppointmentActions id={apt.id} status={apt.status} />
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
