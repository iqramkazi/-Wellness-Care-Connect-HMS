export const dynamic = "force-dynamic";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const statusColors: Record<string, string> = {
  UNPAID: "bg-red-100 text-red-700",
  PAID: "bg-green-100 text-green-700",
  PARTIAL: "bg-yellow-100 text-yellow-700",
};

export default async function MyBills() {
  const { userId } = await auth();
  const patient = await db.patient.findUnique({ where: { userID: userId! } });

  if (!patient) {
    return (
      <div className="text-center py-16">
        <h2 className="text-xl text-gray-500">Please register as a patient first</h2>
      </div>
    );
  }

  const bills = await db.patientBill.findMany({
    where: { patientID: patient.id },
    orderBy: { createdAt: "desc" },
  });

  const payments = await db.payment.findMany({
    where: { patientID: patient.id },
    orderBy: { createdAt: "desc" },
  });

  const totalDue = bills
    .filter((b: any) => b.status !== "PAID")
    .reduce((sum: number, b: any) => sum + Number(b.grandTotal), 0);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">My Bills & Payments</h1>
        {totalDue > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-2">
            <span className="text-sm text-red-600 font-medium">Total Due: &#8377;{totalDue.toFixed(2)}</span>
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl p-4">
        <h2 className="text-lg font-semibold mb-4">My Bills</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 border-b">
              <th className="pb-3 font-medium">#</th>
              <th className="pb-3 font-medium">Items</th>
              <th className="pb-3 font-medium">Total</th>
              <th className="pb-3 font-medium">Discount</th>
              <th className="pb-3 font-medium">Grand Total</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 font-medium">Date</th>
            </tr>
          </thead>
          <tbody>
            {bills.length === 0 && (
              <tr><td colSpan={7} className="py-8 text-center text-gray-400">No bills found</td></tr>
            )}
            {bills.map((bill: any, i: number) => (
              <tr key={bill.id} className="border-b last:border-0 hover:bg-gray-50">
                <td className="py-3">{i + 1}</td>
                <td className="py-3 text-xs">
                  {(bill.items as any[]).map((item: any) => item.description).join(", ")}
                </td>
                <td className="py-3">&#8377;{Number(bill.total).toFixed(2)}</td>
                <td className="py-3">&#8377;{Number(bill.discount).toFixed(2)}</td>
                <td className="py-3 font-medium">&#8377;{Number(bill.grandTotal).toFixed(2)}</td>
                <td className="py-3">
                  <span className={cn("px-2 py-1 rounded-full text-xs font-medium", statusColors[bill.status])}>{bill.status}</span>
                </td>
                <td className="py-3">{format(bill.createdAt, "MMM dd, yyyy")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-white rounded-xl p-4">
        <h2 className="text-lg font-semibold mb-4">Payment History</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 border-b">
              <th className="pb-3 font-medium">#</th>
              <th className="pb-3 font-medium">Amount</th>
              <th className="pb-3 font-medium">Method</th>
              <th className="pb-3 font-medium">Status</th>
              <th className="pb-3 font-medium">Date</th>
            </tr>
          </thead>
          <tbody>
            {payments.length === 0 && (
              <tr><td colSpan={5} className="py-8 text-center text-gray-400">No payments found</td></tr>
            )}
            {payments.map((p: any, i: number) => (
              <tr key={p.id} className="border-b last:border-0 hover:bg-gray-50">
                <td className="py-3">{i + 1}</td>
                <td className="py-3">&#8377;{Number(p.amount).toFixed(2)}</td>
                <td className="py-3">{p.method}</td>
                <td className="py-3">
                  <span className={cn("px-2 py-1 rounded-full text-xs font-medium",
                    p.status === "SUCCESS" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  )}>{p.status}</span>
                </td>
                <td className="py-3">{format(p.createdAt, "MMM dd, yyyy")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
