
export enum AppStep {
  LOGIN = 'LOGIN',
  WELCOME = 'WELCOME',
  USER_INFO = 'USER_INFO',
  UPLOAD_PHOTOS = 'UPLOAD_PHOTOS',
  ANALYZING = 'ANALYZING',
  PATIENT_RESULTS = 'PATIENT_RESULTS',
  DOCTOR_ANALYTICS = 'DOCTOR_ANALYTICS',
  PATIENT_SUCCESS = 'PATIENT_SUCCESS',
  PATIENT_LANDING = 'PATIENT_LANDING',
  MARKETING_CENTER = 'MARKETING_CENTER',
  WALLET_RECHARGE = 'WALLET_RECHARGE',
  DEVELOPER_DASHBOARD = 'DEVELOPER_DASHBOARD',
  SUPPORT = 'SUPPORT',
  CONTENT_STUDIO = 'CONTENT_STUDIO',
  LEAD_MANAGER = 'LEAD_MANAGER',
  SUBSCRIPTION_PLANS = 'SUBSCRIPTION_PLANS',
  NETWORK_DASHBOARD = 'NETWORK_DASHBOARD',
  AI_ASSISTANT = 'AI_ASSISTANT',
  MARKETING_ACADEMY = 'MARKETING_ACADEMY',
  MEDIA_LIBRARY = 'MEDIA_LIBRARY'
}

export interface MediaItem {
  id: string;
  url: string;
  timestamp: string;
  label: string;
  patientName?: string;
  type: 'image' | 'video';
}

export type AppLanguage = 'en' | 'hi' | 'es' | 'fr' | 'de' | 'zh' | 'ja' | 'ar' | 'ru' | 'pt';

export interface UserData {
  firstName: string;
  lastName: string;
  phone: string;
  age: string;
  language: AppLanguage;
  freeScansUsed: number;
}

export interface MarketingHighlight {
  id: string;
  clinicName: string;
  title: string;
  content: string;
  imageUrl?: string;
  timestamp: string;
}

export interface DentalMedia {
  id: string;
  label: string;
  description: string;
  type: 'image' | 'video';
  isMandatory: boolean;
  file: File | null;
  previewUrl: string | null;
  patientNote?: string;
}

export interface AnalysisResult {
  summary: string;
  concerns: string[];
  recommendation: string;
  urgency: 'HIGH' | 'MEDIUM' | 'LOW';
  sources?: Array<{ title: string; uri: string }>;
}

export interface ClinicAccount {
  id: string;
  activationKey: string;
  password?: string;
  name: string;
  doctorName?: string;
  walletBalance: number;
  scanCount: number;
  baseCostPerScan: number; 
  facilitationCharge: number; 
  tier: 'NORMAL' | 'PREMIUM' | 'ELITE';
  subscriptionPlan?: 'SILVER' | 'GOLD' | 'PLATINUM';
  referredBy?: string;
  networkEarnings?: number;
}

export interface DevMetrics {
  totalGlobalScans: number;
  totalSystemRevenue: number;
  devCutTotal: number;
  activeClinics: number;
}
