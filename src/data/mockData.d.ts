export interface Driver {
  id: string;
  name: string;
  employeeId: string;
  route: string;
  status: "active" | "on-break" | "off-duty" | "maintenance";
  hoursWorked: number;
  tripsCompleted: number;
  rating: number;
  safetyScore: number;
  onTimePercentage: number;
  vehicleId: string;
  location: string;
}
export interface RouteAnalytics {
  route: string;
  totalTrips: number;
  averageTime: number;
  passengers: number;
  revenue: number;
  onTimeRate: number;
}
export interface SafetyMetrics {
  month: string;
  incidents: number;
  nearMisses: number;
  safetyScore: number;
}
export interface PerformanceData {
  date: string;
  trips: number;
  hours: number;
  rating: number;
}
export declare const generateDrivers: (count?: number) => Driver[];
export declare const generateRouteAnalytics: () => RouteAnalytics[];
export declare const generateSafetyMetrics: () => SafetyMetrics[];
export declare const generatePerformanceData: (
  days?: number
) => PerformanceData[];
