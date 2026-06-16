"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

interface StatSummaryProps {
  data: {
    PENDING: number;
    SCHEDULED: number;
    COMPLETED: number;
    CANCELLED: number;
  };
  total: number;
}

const COLORS = ["#f59e0b", "#3b82f6", "#10b981", "#ef4444"];

export function StatSummary({ data, total }: StatSummaryProps) {
  const chartData = [
    { name: "Pending", value: data?.PENDING || 0 },
    { name: "Scheduled", value: data?.SCHEDULED || 0 },
    { name: "Completed", value: data?.COMPLETED || 0 },
    { name: "Cancelled", value: data?.CANCELLED || 0 },
  ];

  return (
    <div className="bg-white rounded-xl p-4 h-full">
      <h2 className="text-lg font-semibold mb-2">Appointment Summary</h2>
      <p className="text-sm text-gray-500 mb-4">Total: {total}</p>
      <ResponsiveContainer width="100%" height="80%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={3}
            dataKey="value"
          >
            {chartData.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
