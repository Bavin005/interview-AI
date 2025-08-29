export interface User {
  id: string;
  name: string;
  email?: string;
  locale: string;
  voicePrefs: VoicePreferences;
  createdAt: Date;
}

export interface VoicePreferences {
  language: 'en-US' | 'en-GB' | 'hi-IN' | 'ta-IN';
  accent: 'US' | 'UK' | 'Indian';
  speed: number; // 0.5 - 2.0
}

export interface Session {
  id: string;
  userId: string;
  role: InterviewRole;
  difficulty: Difficulty;
  jobDescription?: string;
  startedAt: Date;
  endedAt?: Date;
  overallScore: number;
  questions: Question[];
  currentQuestionIndex: number;
  status: 'setup' | 'active' | 'completed';
}

export interface Question {
  id: string;
  sessionId: string;
  text: string;
  category: string;
  difficulty: Difficulty;
  askedAt: Date;
  answer?: Answer;
  feedback?: Feedback;
}

export interface Answer {
  id: string;
  questionId: string;
  transcript: string;
  audioUrl?: string;
  durationMs: number;
  wpm: number;
  fillerCount: number;
  sentiment: number;
  clarityScore: number;
  structureScore: number;
  keywordsFound: string[];
}

export interface Feedback {
  id: string;
  answerId: string;
  contentTips: string[];
  deliveryTips: string[];
  scoreBreakdown: ScoreBreakdown;
  modelAnswer: string;
  missedOpportunities: string[];
}

export interface ScoreBreakdown {
  content: number;
  structure: number;
  delivery: number;
  communication: number;
  overall: number;
}

export type InterviewRole = 
  | 'hr' 
  | 'frontend' 
  | 'backend' 
  | 'fullstack' 
  | 'data-analyst' 
  | 'system-design' 
  | 'campus-placement';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface AudioMetrics {
  amplitude: number;
  frequency: number;
  decibels: number;
  isRecording: boolean;
  duration: number;
}

export interface LiveTip {
  id: string;
  type: 'pace' | 'silence' | 'volume' | 'filler';
  message: string;
  severity: 'info' | 'warning';
  timestamp: number;
}