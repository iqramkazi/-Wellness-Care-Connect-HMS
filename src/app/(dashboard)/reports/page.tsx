export const dynamic = "force-dynamic";

import { db } from "@/lib/prisma";
import { Card } from "@/components/ui/card";
import { requireRole } from "@/utils/require-role";
import { Users, Stethoscope, Calendar, CreditCard } from "lucide-react";

export default async function ReportsPage() {
  await requireRole(["admin"]);

  const [totalPatients, totalDoctors, totalAppointments, totalPayments] =
    await Promise.all([
      db.patient.count(),
      db.doctor.count(),
      db.appointment.count(),
      db.payment.aggregate({ _sum: { amount: true } }),
    ]);

  const completedAppointments = await db.appointment.count({
    where: { status: "COMPLETED" },
  });
  const cancelledAppointments = await db.appointment.count({
    where: { status: "CANCELLED" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Reports & Analytics</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-full"><Users className="text-blue-600" size={20} /></div>
            <div>
              <p className="text-2xl font-bold">{totalPatients}</p>
              <p className="text-sm text-gray-500">Total Patients</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-rose-100 rounded-full"><Stethoscope className="text-rose-600" size={20} /></div>
            <div>
              <p className="text-2xl font-bold">{totalDoctors}</p>
              <p className="text-sm text-gray-500">Total Doctors</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-yellow-100 rounded-full"><Calendar className="text-yellow-600" size={20} /></div>
            <div>
              <p className="text-2xl font-bold">{totalAppointments}</p>
              <p className="text-sm text-gray-500">Total Appointments</p>
            </div>
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 rounded-full"><CreditCard className="text-green-600" size={20} /></div>
            <div>
              <p className="text-2xl font-bold">&#8377;{Number(totalPayments._sum.amount || 0).toFixed(0)}</p>
              <p className="text-sm text-gray-500">Total Revenue</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Appointment Breakdown</h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Completed</span>
              <span className="font-medium text-green-600">{completedAppointments}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Cancelled</span>
              <span className="font-medium text-red-600">{cancelledAppointments}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Completion Rate</span>
              <span className="font-medium">
                {totalAppointments > 0
                  ? ((completedAppointments / totalAppointments) * 100).toFixed(1)
                  : 0}%
              </span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">System Summary</h2>
          <div className="space-y-3 text-sm">
            <p className="text-gray-600">
              Care-Connect Wellness Platform provides comprehensive healthcare
              management with modules for patient care, doctor management,
              appointment scheduling, billing, and analytics.
            </p>
            <p className="text-gray-600">
              Use the dashboard to monitor real-time statistics and generate
              reports for operational planning.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
