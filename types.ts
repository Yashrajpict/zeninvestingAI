
export enum RiskLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH'
}

export interface UserProfile {
  age: number;
  monthlySavings: number;
  riskComfort: RiskLevel;
  durationYears: number;
  goal: string;
}

export interface FundDetail {
  name: string;
  category: string;
  currentNav: number;
  oneYearHigh: number;
  oneYearLow: number;
  expectedReturns: number;
  safetyScore: number;
  explanation: string;
  pros: string[];
}

export interface FundRecommendation {
  summary: string;
  funds: FundDetail[];
  potentialGrowth: { year: number; balance: number }[];
}

export interface AppState {
  step: 'intro' | 'form' | 'loading' | 'result' | 'mutual-funds' | 'stocks' | 'help' | 'auth' | 'payment' | 'success';
  profile: UserProfile;
  recommendation: FundRecommendation | null;
  selectedFundType?: string;
}
