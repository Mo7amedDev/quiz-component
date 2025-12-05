export interface Question {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

export interface QuizProps {
  questions: Question[];
  onFinish?: (result: QuizResult) => void;
  showExplanation?: boolean;
  shuffle?: boolean;
  themeColor?: string;
  title?: string;
}

export interface QuizResult {
  score: number;
  totalQuestions: number;
  accuracy: number;
  correctAnswers: number;
  wrongAnswers: number;
  xpEarned: number;
}

export interface QuizState {
  currentQuestionIndex: number;
  selectedOption: number | null;
  isAnswered: boolean;
  isCorrect: boolean | null;
  score: number;
  streak: number;
  maxStreak: number;
  answers: (number | null)[];
}
