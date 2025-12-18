
export enum View {
  LANDING = 'landing',
  AUTH = 'auth',
  DASHBOARD = 'dashboard',
  LEARNING = 'learning',
  QUIZ = 'quiz',
  CERTIFICATE = 'certificate'
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface SubModule {
  id: string;
  title: string;
  content: string;
  imageUrl?: string;
  videoUrl?: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  subModules: SubModule[];
  quiz: QuizQuestion[];
}

export interface UserProfile {
  id: string;
  full_name: string;
  id_number: string;
  completed_module_ids: string[];
  current_module_index: number;
  is_certified: boolean;
}
