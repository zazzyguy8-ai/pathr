export interface OnboardingAnswers {
  age: string;
  country: string;
  city: string;
  languages: string[];
  salaryGoal: string;
  personality: string;
  workMode: string;
  remotePreference: string;
  workLifeBalance: string;
  workType: string;
  willingnessToStudy: string;
  socialComfort: string;
  dreamLifestyle: string;
  workEnvironment: string;
}

export interface Career {
  id: string;
  title: string;
  description: string;
  salaryRange: string;
  matchPercent: number;
  lifestyleType: string;
  aiRisk: "low" | "medium" | "high";
  freedomScore: number;
  remoteLevel: string;
  stressLevel: "low" | "medium" | "high";
  emoji: string;
  gradient: string;
  dailyLife: string;
  workEnvironmentDesc: string;
  growthOutlook: string;
  learningDifficulty: "easy" | "moderate" | "hard";
  salaryProgression: { year: string; salary: string }[];
  roadmap: string[];
  firstSteps: string[];
  skillsNeeded: string[];
  isPremium?: boolean;
}

export type SwipeAction = "pass" | "save" | "explore";

export interface QuizStep {
  key: keyof OnboardingAnswers;
  question: string;
  subtitle?: string;
  type: "single" | "multi" | "slider";
  options?: { label: string; emoji: string; value: string }[];
  sliderLabels?: [string, string];
}
