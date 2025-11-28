import React, { useState } from "react";
import DriverStatistics from "./DriverStatistics";
import DriverPerformance from "./DriverPerformance";
import RouteAnalytics from "./RouteAnalytics";
import SafetyMetrics from "./SafetyMetrics";
import "./Dashboard.css";

type Tab = "overview" | "drivers" | "routes" | "safety";

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>("overview");

  const tabs: { id: Tab; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "drivers", label: "Drivers" },
    { id: "routes", label: "Routes" },
    { id: "safety", label: "Safety" },
  ];

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Dashboards</h1>
        <p>Real-time analytics and insights for fleet management</p>
      </div>

      <div
        style={{
          background: "rgba(255, 255, 255, 0.95)",
          borderRadius: "16px",
          padding: "8px",
          marginBottom: "24px",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
          display: "flex",
          gap: "8px",
        }}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              flex: 1,
              padding: "12px 24px",
              border: "none",
              borderRadius: "12px",
              background:
                activeTab === tab.id
                  ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                  : "transparent",
              color: activeTab === tab.id ? "white" : "#666",
              fontWeight: activeTab === tab.id ? 600 : 400,
              cursor: "pointer",
              transition: "all 0.3s ease",
              fontSize: "14px",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="dashboard-grid">
        {activeTab === "overview" && (
          <>
            <DriverPerformance />
            <SafetyMetrics />
            <div className="dashboard-card">
              <h2>Quick Stats</h2>
              <div className="stats-grid">
                <div className="stat-card">
                  <h4>Active Routes</h4>
                  <p className="stat-value">10</p>
                </div>
                <div className="stat-card">
                  <h4>Fleet Size</h4>
                  <p className="stat-value">45</p>
                </div>
                <div className="stat-card">
                  <h4>Today's Trips</h4>
                  <p className="stat-value">1,247</p>
                </div>
                <div className="stat-card">
                  <h4>Service Level</h4>
                  <p className="stat-value">94.2%</p>
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === "drivers" && (
          <>
            <DriverPerformance />
            <DriverStatistics />
          </>
        )}

        {activeTab === "routes" && <RouteAnalytics />}

        {activeTab === "safety" && <SafetyMetrics />}
      </div>
    </div>
  );
};

export default Dashboard;
