export interface PayPackage {
  id: string;
  name: string;
  hourlyRate: number;
  hoursPerWeek: number;
  housingStipend: number;
  housingStipendFreq: 'weekly' | 'daily';
  mieStipend: number;
  mieStipendFreq: 'weekly' | 'daily';
  oneTimeBonuses: number;
  contractLengthWeeks: number;
  estimatedTaxRate: number; // percentage as decimal (e.g., 25% = 25)
}

export interface CalculatedResults {
  weeklyTaxable: number;
  weeklyHousing: number;
  weeklyMie: number;
  weeklyBonuses: number;
  totalWeeklyGross: number;
  totalWeeklyStipends: number;
  blendedHourlyRate: number;
  estimatedWeeklyNet: number;
  overtimeRate: number;
  totalContractValue: number;
}