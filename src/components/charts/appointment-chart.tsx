"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface ChartData {
  name: string;
  appointments: number;
  completed: number;
}

export function AppointmentChart({ data }: { data: ChartData[] }) {
  return (
    <div className="bg-white rounded-xl p-4 h-full">
      <h2 className="text-lg font-semibold mb-4">Appointment Overview</h2>
      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={data} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Legend />
          <Bar
            dataKey="appointments"
            fill="#3b82f6"
            radius={[4, 4, 0, 0]}
            name="Appointments"
          />
          <Bar
            dataKey="completed"
            fill="#10b981"
            radius={[4, 4, 0, 0]}
            name="Completed"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
