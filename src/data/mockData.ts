// Mock data generator for TTC UK Driver Dashboards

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

const driverNames = [
  "James Mitchell",
  "Sarah Thompson",
  "Michael Brown",
  "Emma Wilson",
  "David Anderson",
  "Olivia Martinez",
  "Robert Taylor",
  "Sophia Garcia",
  "William Jones",
  "Isabella Davis",
  "Richard Miller",
  "Charlotte White",
  "Joseph Moore",
  "Amelia Jackson",
  "Thomas Harris",
  "Mia Martin",
  "Christopher Lee",
  "Harper Thompson",
  "Daniel Walker",
  "Evelyn Hall",
];

const routes = [
  "Route 1: Central London",
  "Route 2: Heathrow Express",
  "Route 3: City Loop",
  "Route 4: West End",
  "Route 5: East London",
  "Route 6: North Circular",
  "Route 7: South Bank",
  "Route 8: Docklands",
  "Route 9: Greenwich",
  "Route 10: Canary Wharf",
];

const locations = [
  "Central Station",
  "Heathrow Terminal",
  "Victoria Station",
  "Paddington",
  "King's Cross",
  "Waterloo",
  "London Bridge",
  "Canary Wharf",
  "Greenwich",
];

export const generateDrivers = (count: number = 20): Driver[] => {
  return Array.from({ length: count }, (_, i) => {
    const statuses: Driver["status"][] = [
      "active",
      "on-break",
      "off-duty",
      "maintenance",
    ];
    const status = statuses[Math.floor(Math.random() * statuses.length)];

    return {
      id: `DRV-${String(i + 1).padStart(4, "0")}`,
      name: driverNames[i % driverNames.length],
      employeeId: `EMP-${String(i + 1).padStart(5, "0")}`,
      route: routes[Math.floor(Math.random() * routes.length)],
      status,
      hoursWorked: Math.round((Math.random() * 8 + 2) * 10) / 10,
      tripsCompleted: Math.floor(Math.random() * 30 + 10),
      rating: Math.round((Math.random() * 1.5 + 3.5) * 10) / 10,
      safetyScore: Math.round((Math.random() * 20 + 80) * 10) / 10,
      onTimePercentage: Math.round((Math.random() * 15 + 85) * 10) / 10,
      vehicleId: `VEH-${String(Math.floor(Math.random() * 100) + 1).padStart(
        3,
        "0"
      )}`,
      location: locations[Math.floor(Math.random() * locations.length)],
    };
  });
};

export const generateRouteAnalytics = (): RouteAnalytics[] => {
  return routes.map((route) => ({
    route,
    totalTrips: Math.floor(Math.random() * 200 + 50),
    averageTime: Math.round((Math.random() * 20 + 25) * 10) / 10,
    passengers: Math.floor(Math.random() * 5000 + 1000),
    revenue: Math.round((Math.random() * 10000 + 5000) * 100) / 100,
    onTimeRate: Math.round((Math.random() * 10 + 88) * 10) / 10,
  }));
};

export const generateSafetyMetrics = (): SafetyMetrics[] => {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return months.map((month) => ({
    month,
    incidents: Math.floor(Math.random() * 5),
    nearMisses: Math.floor(Math.random() * 15 + 5),
    safetyScore: Math.round((Math.random() * 10 + 90) * 10) / 10,
  }));
};

export const generatePerformanceData = (
  days: number = 30
): PerformanceData[] => {
  return Array.from({ length: days }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (days - i - 1));
    return {
      date: date.toISOString().split("T")[0],
      trips: Math.floor(Math.random() * 50 + 20),
      hours: Math.round((Math.random() * 4 + 6) * 10) / 10,
      rating: Math.round((Math.random() * 1 + 4) * 10) / 10,
    };
  });
};
