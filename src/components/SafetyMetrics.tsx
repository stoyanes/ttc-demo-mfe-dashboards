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
  ComposedChart,
  Bar,
} from "recharts";
import { generateSafetyMetrics } from "../data/mockData";
import "./Dashboard.css";

const SafetyMetrics: React.FC = () => {
  const safetyData = generateSafetyMetrics();

  const currentMonth = safetyData[safetyData.length - 1];
  const totalIncidents = safetyData.reduce((sum, d) => sum + d.incidents, 0);
  const totalNearMisses = safetyData.reduce((sum, d) => sum + d.nearMisses, 0);
  const avgSafetyScore =
    safetyData.reduce((sum, d) => sum + d.safetyScore, 0) / safetyData.length;

  return (
    <>
      <div className="dashboard-card">
        <h2>Safety Metrics Overview</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <h4>Total Incidents</h4>
            <p className="stat-value">{totalIncidents}</p>
          </div>
          <div className="stat-card">
            <h4>Near Misses</h4>
            <p className="stat-value">{totalNearMisses}</p>
          </div>
          <div className="stat-card">
            <h4>Avg Safety Score</h4>
            <p className="stat-value">
              {Math.round(avgSafetyScore * 10) / 10}%
            </p>
          </div>
          <div className="stat-card">
            <h4>Current Month</h4>
            <p className="stat-value">{currentMonth.safetyScore}%</p>
          </div>
        </div>
      </div>

      <div className="dashboard-card">
        <h2>Safety Trends</h2>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={safetyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" tick={{ fill: "#666", fontSize: 12 }} />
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
              />
              <Legend />
              <Bar
                yAxisId="left"
                dataKey="incidents"
                fill="#ef4444"
                name="Incidents"
                radius={[8, 8, 0, 0]}
              />
              <Bar
                yAxisId="left"
                dataKey="nearMisses"
                fill="#f59e0b"
                name="Near Misses"
                radius={[8, 8, 0, 0]}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="safetyScore"
                stroke="#10b981"
                strokeWidth={3}
                dot={{ fill: "#10b981", r: 5 }}
                name="Safety Score (%)"
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  );
};

export default SafetyMetrics;
