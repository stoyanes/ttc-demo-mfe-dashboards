import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { generateRouteAnalytics } from "../data/mockData";
import "./Dashboard.css";

const RouteAnalytics: React.FC = () => {
  const routeData = generateRouteAnalytics();

  const COLORS = [
    "#667eea",
    "#764ba2",
    "#f093fb",
    "#4facfe",
    "#43e97b",
    "#fa709a",
    "#fee140",
    "#30cfd0",
    "#a8edea",
    "#fed6e3",
  ];

  const pieData = routeData.slice(0, 5).map((route) => ({
    name: route.route.split(":")[1]?.trim() || route.route,
    value: route.totalTrips,
  }));

  return (
    <>
      <div className="dashboard-card">
        <h2>Route Performance</h2>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={routeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="route"
                tick={{ fill: "#666", fontSize: 11 }}
                angle={-45}
                textAnchor="end"
                height={100}
              />
              <YAxis tick={{ fill: "#666", fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(255, 255, 255, 0.95)",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Bar
                dataKey="totalTrips"
                fill="#667eea"
                name="Total Trips"
                radius={[8, 8, 0, 0]}
              />
              <Bar
                dataKey="passengers"
                fill="#764ba2"
                name="Passengers"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="dashboard-card">
        <h2>Top Routes Distribution</h2>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name}: ${(percent * 100).toFixed(0)}%`
                }
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(255, 255, 255, 0.95)",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="dashboard-card full-width-card">
        <h2>Route Analytics Table</h2>
        <div style={{ overflowX: "auto" }}>
          <table className="route-table">
            <thead>
              <tr>
                <th>Route</th>
                <th>Total Trips</th>
                <th>Avg Time (min)</th>
                <th>Passengers</th>
                <th>Revenue (£)</th>
                <th>On-Time Rate</th>
              </tr>
            </thead>
            <tbody>
              {routeData.map((route, index) => (
                <tr key={index}>
                  <td>
                    <strong>{route.route}</strong>
                  </td>
                  <td>{route.totalTrips}</td>
                  <td>{route.averageTime}</td>
                  <td>{route.passengers.toLocaleString()}</td>
                  <td>
                    £
                    {route.revenue.toLocaleString("en-GB", {
                      minimumFractionDigits: 2,
                    })}
                  </td>
                  <td>
                    <div>
                      {route.onTimeRate}%
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{ width: `${route.onTimeRate}%` }}
                        />
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default RouteAnalytics;
