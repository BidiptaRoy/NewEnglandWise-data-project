export type DatasetType = 'income' | 'education' | 'crime' | 'healthcare' | 'politics' | 'calculator';

export interface UserPreferences {
  income: number;
  politicalStanding: 'democrat' | 'republican' | '';
  educationPreference: 'public' | 'private' | 'charter' | '';
}

export interface State {
  id: string;
  name: string;
  abbreviation: string;
  medianIncome: number;
  educationLevel: number;
  healthcareAccess: number;
  crimeRate: number;
  politicalDistribution: {
    democrat: number;
    republican: number;
    other: number;
  };
}

export interface StateMapData extends State {
  path: string;
  centerX: number;
  centerY: number;
}
