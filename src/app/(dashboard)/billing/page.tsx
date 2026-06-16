export const dynamic = "force-dynamic";

import { db } from "@/lib/prisma";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { MarkAsPaidButton } from "@/components/mark-as-paid-button";
import { requireRole } from "@/utils/require-role";

const statusColors: Record<string, string> = {
  UNPAID: "bg-red-100 text-red-700",
  PAID: "bg-green-100 text-green-700",
  PARTIAL: "bg-yellow-100 text-yellow-700",
};

export default async function BillingPage() {
  await requireRole(["admin"]);

  const bills = await db.patientBill.findMany({
    include: { patient: true, appointment: true },
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  const payments = await db.payment.findMany({
    include: { patient: true, appointment: true },
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Billing & Payments</h1>
        <Button asChild>
          <Link href="/billing/new">
            <Plus className="mr-2 h-4 w-4" /> Generate Bill
          </Link>
        </Button>
      </div>

      <div className="bg-white rounded-xl p-4">
        <h2 className="text-lg font-semibold mb-4">Patient Bills</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-3 font-medium">#</th>
                <th className="pb-3 font-medium">Patient</th>
                <th className="pb-3 font-medium">Total</th>
                <th className="pb-3 font-medium">Discount</th>
                <th className="pb-3 font-medium">Tax</th>
                <th className="pb-3 font-medium">Grand Total</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {bills.length === 0 && (
                <tr><td colSpan={9} className="py-8 text-center text-gray-400">No bills found</td></tr>
              )}
              {bills.map((bill: any, i: number) => (
                <tr key={bill.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="py-3">{i + 1}</td>
                  <td className="py-3">{bill.patient.first_name} {bill.patient.last_name}</td>
                  <td className="py-3">&#8377;{Number(bill.total).toFixed(2)}</td>
                  <td className="py-3">&#8377;{Number(bill.discount).toFixed(2)}</td>
                  <td className="py-3">&#8377;{Number(bill.tax).toFixed(2)}</td>
                  <td className="py-3 font-medium">&#8377;{Number(bill.grandTotal).toFixed(2)}</td>
                  <td className="py-3">
                    <span className={cn("px-2 py-1 rounded-full text-xs font-medium", statusColors[bill.status])}>
                      {bill.status}
                    </span>
                  </td>
                  <td className="py-3">{format(bill.createdAt, "MMM dd, yyyy")}</td>
                  <td className="py-3">
                    {bill.status !== "PAID" && (
                      <MarkAsPaidButton billId={bill.id} />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4">
        <h2 className="text-lg font-semibold mb-4">Payment History</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="pb-3 font-medium">#</th>
                <th className="pb-3 font-medium">Patient</th>
                <th className="pb-3 font-medium">Amount</th>
                <th className="pb-3 font-medium">Method</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {payments.length === 0 && (
                <tr><td colSpan={6} className="py-8 text-center text-gray-400">No payments found</td></tr>
              )}
              {payments.map((p: any, i: number) => (
                <tr key={p.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="py-3">{i + 1}</td>
                  <td className="py-3">{p.patient.first_name} {p.patient.last_name}</td>
                  <td className="py-3">&#8377;{Number(p.amount).toFixed(2)}</td>
                  <td className="py-3">{p.method}</td>
                  <td className="py-3">
                    <span className={cn("px-2 py-1 rounded-full text-xs font-medium",
                      p.status === "SUCCESS" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                    )}>
                      {p.status}
                    </span>
                  </td>
                  <td className="py-3">{format(p.createdAt, "MMM dd, yyyy")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
