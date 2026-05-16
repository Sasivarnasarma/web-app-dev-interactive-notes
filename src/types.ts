export type Question = {
  question: string;
  answers: { answer: string; explanation: string }[];
  correctAnswer: number;
  hint: string;
  overallExplanation: string;
};

export type SectionProps = {
  onComplete: (score?: number) => void;
  isCompleted: boolean;
  onNavigate?: (id: string) => void;
};

export type AccentColor =
  | "indigo"
  | "fuchsia"
  | "amber"
  | "blue"
  | "green"
  | "cyan"
  | "red"
  | "sky"
  | "orange"
  | "emerald";
