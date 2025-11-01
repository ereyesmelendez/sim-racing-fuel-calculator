export interface CalculatorInputs {
  maxFuel: number;
  fuelPerLap: number;
  lapTimeMinutes: number;
  lapTimeSeconds: number;
  raceHours: number;
  raceMinutes: number;
}

export interface CalculationResults {
  totalFuelNeeded: number;
  totalLaps: number;
  pitStops: number;
  fuelSavingTarget: number;
  lapsPerStint: number;
  fuelForLastStint: number;
  lapsOnFinalStint: number;
}