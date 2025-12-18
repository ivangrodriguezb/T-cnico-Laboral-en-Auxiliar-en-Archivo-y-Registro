
export enum View {
  LANDING = 'landing',
  AUTH = 'auth',
  DASHBOARD = 'dashboard',
  LEARNING = 'learning',
  EVALUATION = 'evaluation',
  CERTIFICATE = 'certificate'
}

export interface Module {
  id: string;
  title: string;
  semester: number;
  ciclo: number;
  description: string;
  content: string[];
  icon: string;
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface UserProfile {
  id: string;
  full_name: string;
  id_number: string;
  completed_modules: string[];
  exam_passed: boolean;
  exam_score: number;
}
