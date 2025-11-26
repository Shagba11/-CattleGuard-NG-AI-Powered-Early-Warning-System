
import { Disease, RiskLevel, StateData, AlertLog, User, UserRole } from './types';

// Simplified SVG paths representing Northern Nigeria states relative positions
// These are stylized polygons for the visualization
export const NIGERIA_NORTH_STATES: StateData[] = [
  {
    id: 'sokoto',
    name: 'Sokoto',
    coordinates: 'M 20,40 L 60,30 L 70,60 L 30,70 Z',
    currentRisk: 0.85,
    riskLevel: RiskLevel.Critical,
    dominantDisease: Disease.CBPP,
    cattlePopulation: 1200000,
    lastUpdated: '2025-11-24'
  },
  {
    id: 'kebbi',
    name: 'Kebbi',
    coordinates: 'M 20,40 L 30,70 L 60,90 L 20,110 Z',
    currentRisk: 0.65,
    riskLevel: RiskLevel.Moderate,
    dominantDisease: Disease.Trypanosomiasis,
    cattlePopulation: 950000,
    lastUpdated: '2025-11-24'
  },
  {
    id: 'zamfara',
    name: 'Zamfara',
    coordinates: 'M 60,30 L 100,30 L 110,70 L 70,60 Z',
    currentRisk: 0.95,
    riskLevel: RiskLevel.Critical,
    dominantDisease: Disease.Anthrax,
    cattlePopulation: 1500000,
    lastUpdated: '2025-11-24'
  },
  {
    id: 'katsina',
    name: 'Katsina',
    coordinates: 'M 100,30 L 140,20 L 150,60 L 110,70 Z',
    currentRisk: 0.92,
    riskLevel: RiskLevel.Critical,
    dominantDisease: Disease.FMD,
    cattlePopulation: 1100000,
    lastUpdated: '2025-11-24'
  },
  {
    id: 'kano',
    name: 'Kano',
    coordinates: 'M 140,20 L 180,30 L 170,70 L 150,60 Z',
    currentRisk: 0.45,
    riskLevel: RiskLevel.Low,
    dominantDisease: Disease.LSD,
    cattlePopulation: 800000,
    lastUpdated: '2025-11-24'
  },
  {
    id: 'jigawa',
    name: 'Jigawa',
    coordinates: 'M 180,30 L 220,25 L 210,60 L 170,70 Z',
    currentRisk: 0.55,
    riskLevel: RiskLevel.Moderate,
    dominantDisease: Disease.CBPP,
    cattlePopulation: 900000,
    lastUpdated: '2025-11-24'
  },
  {
    id: 'kaduna',
    name: 'Kaduna',
    coordinates: 'M 110,70 L 170,70 L 160,120 L 80,110 Z',
    currentRisk: 0.72,
    riskLevel: RiskLevel.High,
    dominantDisease: Disease.Anthrax,
    cattlePopulation: 1300000,
    lastUpdated: '2025-11-24'
  },
  {
    id: 'bauchi',
    name: 'Bauchi',
    coordinates: 'M 210,60 L 260,50 L 250,100 L 170,70 Z',
    currentRisk: 0.35,
    riskLevel: RiskLevel.Low,
    dominantDisease: Disease.LSD,
    cattlePopulation: 1050000,
    lastUpdated: '2025-11-24'
  },
  {
    id: 'gombe',
    name: 'Gombe',
    coordinates: 'M 260,50 L 290,60 L 280,90 L 250,100 Z',
    currentRisk: 0.25,
    riskLevel: RiskLevel.Low,
    dominantDisease: Disease.FMD,
    cattlePopulation: 600000,
    lastUpdated: '2025-11-24'
  },
  {
    id: 'plateau',
    name: 'Plateau',
    coordinates: 'M 160,120 L 250,100 L 240,140 L 170,140 Z',
    currentRisk: 0.60,
    riskLevel: RiskLevel.Moderate,
    dominantDisease: Disease.Trypanosomiasis,
    cattlePopulation: 750000,
    lastUpdated: '2025-11-24'
  },
  {
    id: 'borno',
    name: 'Borno',
    coordinates: 'M 290,20 L 360,10 L 350,90 L 290,60 Z',
    currentRisk: 0.88,
    riskLevel: RiskLevel.Critical,
    dominantDisease: Disease.CBPP,
    cattlePopulation: 1800000,
    lastUpdated: '2025-11-24'
  },
  {
    id: 'adamawa',
    name: 'Adamawa',
    coordinates: 'M 280,90 L 350,90 L 330,150 L 280,130 Z',
    currentRisk: 0.50,
    riskLevel: RiskLevel.Moderate,
    dominantDisease: Disease.FMD,
    cattlePopulation: 1150000,
    lastUpdated: '2025-11-24'
  }
];

export const MOCK_ALERTS: AlertLog[] = [
  {
    id: 'alert-001',
    timestamp: '2025-11-24 08:30',
    state: 'Sokoto',
    lga: 'Gudu',
    disease: Disease.CBPP,
    recipients: 1450,
    messageEng: 'WARNING: High risk of CBPP detected in Gudu LGA. Restrict movement.',
    messageHausa: 'GARGADI: Hadarin cutar CBPP yana karuwa a Gudu LGA. Hana shiga da fice.',
    status: 'Sent',
    read: false
  },
  {
    id: 'alert-002',
    timestamp: '2025-11-23 14:15',
    state: 'Katsina',
    lga: 'Jibia',
    disease: Disease.FMD,
    recipients: 890,
    messageEng: 'ALERT: FMD outbreak likely in Jibia based on market data. Vaccinate now.',
    messageHausa: 'GARGADI: Cutar FMD na iya bulla a Jibia. Yi rigakafi yanzu.',
    status: 'Sent',
    read: true
  },
  {
    id: 'alert-003',
    timestamp: '2025-11-23 09:00',
    state: 'Zamfara',
    lga: 'Talata Mafara',
    disease: Disease.Anthrax,
    recipients: 2100,
    messageEng: 'CRITICAL: Anthrax spores predicted active. Avoid grazing in lowlands.',
    messageHausa: 'GARGADI MAI ZAFI: An hango kwayar Anthrax. Kada a yi kiwo a kwari.',
    status: 'Sent', // Fixed from Failed to Sent
    read: false
  }
];

export const MOCK_USERS: User[] = [
  {
    id: 'u-001',
    name: 'Dr. Ibrahim Yusuf',
    role: UserRole.VetOfficer,
    location: 'Sokoto State Ministry',
    phone: '+234 803 123 4567',
    email: 'i.yusuf@sokotovets.gov.ng',
    active: true,
    lastActive: '10 mins ago',
    assignedLGA: 'Gudu',
  },
  {
    id: 'u-002',
    name: 'Dr. Sarah Danjuma',
    role: UserRole.VetOfficer,
    location: 'Katsina Zonal Office',
    phone: '+234 809 987 6543',
    email: 's.danjuma@katsinaagric.gov.ng',
    active: true,
    lastActive: '1 hour ago',
    assignedLGA: 'Jibia',
  },
  {
    id: 'u-003',
    name: 'Mallam Musa Shehu',
    role: UserRole.Herder,
    location: 'Zamfara North',
    phone: '+234 705 555 1212',
    active: true,
    lastActive: '5 mins ago',
    herdSize: 250
  },
  {
    id: 'u-004',
    name: 'Alhaji Bello Kano',
    role: UserRole.Herder,
    location: 'Kano Borders',
    phone: '+234 812 333 4444',
    active: false,
    lastActive: '2 days ago',
    herdSize: 500
  },
  {
    id: 'u-005',
    name: 'Dr. Chinedu Okafor',
    role: UserRole.VetOfficer,
    location: 'Federal Field Office',
    phone: '+234 803 111 2222',
    email: 'c.okafor@fmard.gov.ng',
    active: true,
    lastActive: 'Just now',
    assignedLGA: 'FCT/Regional'
  }
];

export const CHART_COLORS = {
  [Disease.CBPP]: '#ef4444', // Red
  [Disease.FMD]: '#f97316', // Orange
  [Disease.Anthrax]: '#a855f7', // Purple
  [Disease.LSD]: '#eab308', // Yellow
  [Disease.Trypanosomiasis]: '#3b82f6' // Blue
};
