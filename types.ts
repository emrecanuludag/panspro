
export type CategoryKey = 'P' | 'N' | 'G';

export interface PanssOption {
  value: number;
  label: string;
  description: string;
}

export interface PanssQuestion {
  id: string;
  category: CategoryKey;
  title: string;
  definition: string;
  options: PanssOption[];
}

export interface AssessmentData {
  patientName: string;
  date: string;
  scores: Record<string, number>;
}
