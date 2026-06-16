import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface AppointmentData {
  id: number;
  date: Date;
  time: string;
  status: string;
  patient: {
    first_name: string;
    last_name: string;
  };
  doctor: {
    first_name: string;
    last_name: string;
    specialization: string;
  };
}

const statusColors: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-700",
  SCHEDULED: "bg-blue-100 text-blue-700",
  COMPLETED: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-700",
};

export function RecentAppointments({ data }: { data: AppointmentData[] }) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Recent Appointments</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 border-b">
              <th className="pb-3 font-medium">Patient</th>
              <th className="pb-3 font-medium">Doctor</th>
              <th className="pb-3 font-medium">Date</th>
              <th className="pb-3 font-medium">Time</th>
              <th className="pb-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {data?.length === 0 && (
              <tr>
                <td colSpan={5} className="py-8 text-center text-gray-400">
                  No appointments found
                </td>
              </tr>
            )}
            {data?.map((appointment) => (
              <tr
                key={appointment.id}
                className="border-b last:border-0 hover:bg-gray-50"
              >
                <td className="py-3">
                  {appointment.patient.first_name}{" "}
                  {appointment.patient.last_name}
                </td>
                <td className="py-3">
                  Dr. {appointment.doctor.first_name}{" "}
                  {appointment.doctor.last_name}
                </td>
                <td className="py-3">
                  {format(new Date(appointment.date), "MMM dd, yyyy")}
                </td>
                <td className="py-3">{appointment.time}</td>
                <td className="py-3">
                  <span
                    className={cn(
                      "px-2 py-1 rounded-full text-xs font-medium",
                      statusColors[appointment.status] ||
                        "bg-gray-100 text-gray-700"
                    )}
                  >
                    {appointment.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
