interface MotorcycleLog {
  date: string;
  currentOdometer: number;
  rideQuality: 1 | 2 | 3 | 4 | 5; // Restricting this to a 1-5 rating!
  visualCheckPassed: boolean;
  gasLevel: "Empty" | "Half" | "Full";
  weather: "Sunny" | "Rainy" | "Cloudy";
}

// Now we create our first log for today!
const todaysRide: MotorcycleLog = {
  date: "2026-08-08",
  currentOdometer: 45020,
  rideQuality: 4,
  visualCheckPassed: true,
  gasLevel: "Half",
  weather: "Sunny",
};
