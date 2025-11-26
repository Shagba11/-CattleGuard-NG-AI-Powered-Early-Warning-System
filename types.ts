
export enum Disease {
  CBPP = 'CBPP',
  FMD = 'FMD',
  Anthrax = 'Anthrax',
  LSD = 'LSD',
  Trypanosomiasis = 'Trypanosomiasis'
}

export enum RiskLevel {
  Low = 'Low',
  Moderate = 'Moderate',
  High = 'High',
  Critical = 'Critical'
}

export enum UserRole {
  Admin = 'Admin',
  VetOfficer = 'Veterinary Officer',
  Herder = 'Herder'
}

export interface StateData {
  id: string;
  name: string;
  coordinates: string; // SVG path data
  currentRisk: number; // 0.0 to 1.0
  riskLevel: RiskLevel;
  dominantDisease: Disease;
  cattlePopulation: number;
  lastUpdated: string;
}

export interface HistoricalPoint {
  date: string;
  riskScore: number;
  rainfall: number; // mm
  temp: number; // celsius
  ndvi: number; // 0-1
}

export interface AlertLog {
  id: string;
  timestamp: string;
  state: string;
  lga: string;
  disease: Disease;
  recipients: number;
  messageEng: string;
  messageHausa: string;
  status: 'Sent' | 'Failed' | 'Pending';
  read?: boolean;
}

export interface WeatherData {
  temp: number;
  humidity: number;
  rainfall: number;
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  location: string;
  phone: string;
  email?: string;
  active: boolean;
  lastActive: string;
  assignedLGA?: string; // For vets
  herdSize?: number; // For herders
  avatar?: string;
}
