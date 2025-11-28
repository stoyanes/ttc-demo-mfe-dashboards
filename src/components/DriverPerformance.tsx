import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import { generatePerformanceData } from "../data/mockData";
import "./Dashboard.css";

const DriverPerformance: React.FC = () => {
  const performanceData = generatePerformanceData(30);

  return (
    <div className="dashboard-card">
      <h2>Driver Performance Trends</h2>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={performanceData}>
            <defs>
              <linearGradient id="colorTrips" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#667eea" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#667eea" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#764ba2" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#764ba2" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="date"
              tick={{ fill: "#666", fontSize: 12 }}
              tickFormatter={(value) =>
                new Date(value).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                })
              }
            />
            <YAxis yAxisId="left" tick={{ fill: "#666", fontSize: 12 }} />
            <YAxis
              yAxisId="right"
              orientation="right"
              tick={{ fill: "#666", fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
              }}
              labelFormatter={(value) =>
                new Date(value).toLocaleDateString("en-GB", {
                  weekday: "short",
                  day: "numeric",
                  month: "short",
                })
              }
            />
            <Legend />
            <Area
              yAxisId="left"
              type="monotone"
              dataKey="trips"
              stroke="#667eea"
              fillOpacity={1}
              fill="url(#colorTrips)"
              name="Trips Completed"
            />
            <Area
              yAxisId="right"
              type="monotone"
              dataKey="hours"
              stroke="#764ba2"
              fillOpacity={1}
              fill="url(#colorHours)"
              name="Hours Worked"
            />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="rating"
              stroke="#fbbf24"
              strokeWidth={3}
              dot={{ fill: "#fbbf24", r: 4 }}
              name="Average Rating"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DriverPerformance;
