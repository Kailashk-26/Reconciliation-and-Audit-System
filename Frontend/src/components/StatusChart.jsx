import { CircleAlert } from "lucide-react";
import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const chartColors = {
  Total: "#1f2937",     // gray-800
  Matched: "#22c55e",   // green-500
  Unmatched: "#ef4444", // red-500
  Partial: "#f97316",   // orange-500
  Duplicate: "#eab308", // yellow-500
  Accuracy: "#3b82f6",  // blue-500
};

const StatusChart =({data}) => {
  if (!data||data.length === 0) return <p className="mt-6 text-2xl flex items-center justify-center gap-2"><CircleAlert/> No chart data</p>;

  const chartData =data.map((d) => ({
    ...d,
    fill: chartColors[d._id] || "#94a3b8",
  }));

  return (
    <div className="w-full h-72 bg-white mt-2 p-4 rounded-xl shadow">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            dataKey="count"
            nameKey="_id"
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={3}
          />

          <Tooltip />
        </PieChart>
      </ResponsiveContainer>

    </div>
  );
};

export default StatusChart;
