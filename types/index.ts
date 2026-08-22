export type MathCategory =
  | 'arithmetic'
  | 'fractions'
  | 'percentages'
  | 'ratios'
  | 'algebra'
  | 'linear-equations'
  | 'quadratic-equations'
  | 'polynomials'
  | 'factorization'
  | 'inequalities'
  | 'systems'
  | 'geometry'
  | 'trigonometry'
  | 'calculus'
  | 'limits'
  | 'derivatives'
  | 'integrals'
  | 'statistics'
  | 'probability'
  | 'matrices'
  | 'vectors'
  | 'complex-numbers'
  | 'logarithms'
  | 'exponents'
  | 'number-theory'
  | 'unit-conversion'
  | 'unknown';

export interface Step {
  title: string;
  content: string;
}

export interface MathSolution {
  id: string;
  problem: string;
  category: MathCategory;
  steps: Step[];
  answer: string;
  confidence: number;
  timestamp: number;
  saved?: boolean;
  method?: string;
}

export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type PracticeSubject = 'Algebra' | 'Geometry' | 'Calculus' | 'Trigonometry' | 'Statistics' | 'Arithmetic';

export interface PracticeQuestion {
  id: string;
  subject: PracticeSubject;
  difficulty: Difficulty;
  question: string;
  answer: string;
  explanation: string;
  choices?: string[];
  userAnswer?: string;
  correct?: boolean;
}

export interface PracticeSession {
  id: string;
  subject: PracticeSubject;
  difficulty: Difficulty;
  questions: PracticeQuestion[];
  score: number;
  startedAt: number;
  completedAt?: number;
}

export type FriendStatus = 'friend' | 'pending-sent' | 'pending-received' | 'blocked';

export interface Friend {
  id: string;
  username: string;
  displayName: string;
  avatar?: string;
  status: FriendStatus;
  online?: boolean;
  lastSeen?: number;
  bio?: string;
}

export type MessageType = 'text' | 'image' | 'math' | 'solution';

export interface ChatMessage {
  id: string;
  chatId: string;
  senderId: string;
  type: MessageType;
  text?: string;
  imageUri?: string;
  solution?: MathSolution;
  replyTo?: string;
  reactions: Record<string, string[]>;
  timestamp: number;
  deleted?: boolean;
}

export interface Chat {
  id: string;
  friendId: string;
  messages: ChatMessage[];
  unread: number;
  updatedAt: number;
}

export interface UserProfile {
  id: string;
  name: string;
  username: string;
  avatar?: string;
  problemsSolved: number;
  accuracy: number;
  streak: number;
  practiceScore: number;
  createdAt: number;
}

export interface AppSettings {
  theme: 'dark' | 'light' | 'system';
  notifications: boolean;
  haptics: boolean;
  language: string;
  sound: boolean;
  onboarded: boolean;
}

export type CalculatorMode =
  | 'basic'
  | 'scientific'
  | 'fractions'
  | 'percentage'
  | 'equation'
  | 'matrix'
  | 'statistics'
  | 'geometry'
  | 'converter';
