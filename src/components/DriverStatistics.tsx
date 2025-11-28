import React, { useMemo } from "react";
import { generateDrivers, type Driver } from "../data/mockData";
import "./Dashboard.css";

const DriverStatistics: React.FC = () => {
  const drivers = useMemo(() => generateDrivers(20), []);

  const stats = useMemo(() => {
    const active = drivers.filter((d) => d.status === "active").length;
    const totalTrips = drivers.reduce((sum, d) => sum + d.tripsCompleted, 0);
    const avgRating =
      drivers.reduce((sum, d) => sum + d.rating, 0) / drivers.length;
    const avgSafety =
      drivers.reduce((sum, d) => sum + d.safetyScore, 0) / drivers.length;

    return {
      total: drivers.length,
      active,
      totalTrips,
      avgRating: Math.round(avgRating * 10) / 10,
      avgSafety: Math.round(avgSafety * 10) / 10,
    };
  }, [drivers]);

  const getStatusClass = (status: Driver["status"]) => {
    const statusMap: Record<Driver["status"], string> = {
      active: "status-active",
      "on-break": "status-on-break",
      "off-duty": "status-off-duty",
      maintenance: "status-maintenance",
    };
    return `status-badge ${statusMap[status]}`;
  };

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    return (
      <span className="rating-stars">
        {"★".repeat(fullStars)}
        {hasHalfStar && "½"}
        {"☆".repeat(5 - fullStars - (hasHalfStar ? 1 : 0))}
      </span>
    );
  };

  return (
    <div className="dashboard-card full-width-card">
      <h2>Driver Statistics & Details</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <h4>Total Drivers</h4>
          <p className="stat-value">{stats.total}</p>
        </div>
        <div className="stat-card">
          <h4>Active Now</h4>
          <p className="stat-value">{stats.active}</p>
        </div>
        <div className="stat-card">
          <h4>Total Trips</h4>
          <p className="stat-value">{stats.totalTrips}</p>
        </div>
        <div className="stat-card">
          <h4>Avg Rating</h4>
          <p className="stat-value">{stats.avgRating}</p>
        </div>
        <div className="stat-card">
          <h4>Avg Safety</h4>
          <p className="stat-value">{stats.avgSafety}%</p>
        </div>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table className="drivers-table">
          <thead>
            <tr>
              <th>Driver ID</th>
              <th>Name</th>
              <th>Route</th>
              <th>Status</th>
              <th>Trips</th>
              <th>Hours</th>
              <th>Rating</th>
              <th>Safety Score</th>
              <th>On-Time %</th>
              <th>Location</th>
            </tr>
          </thead>
          <tbody>
            {drivers.map((driver) => (
              <tr key={driver.id}>
                <td>
                  <strong>{driver.id}</strong>
                </td>
                <td>{driver.name}</td>
                <td>{driver.route}</td>
                <td>
                  <span className={getStatusClass(driver.status)}>
                    {driver.status}
                  </span>
                </td>
                <td>{driver.tripsCompleted}</td>
                <td>{driver.hoursWorked}h</td>
                <td>
                  {renderStars(driver.rating)} ({driver.rating})
                </td>
                <td>
                  <div>
                    {driver.safetyScore}%
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{ width: `${driver.safetyScore}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td>{driver.onTimePercentage}%</td>
                <td>{driver.location}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DriverStatistics;
