import { create } from 'zustand';
import { Session, Question, Answer, Feedback, AudioMetrics, LiveTip } from '../types/interview';

interface InterviewState {
  session: Session | null;
  currentQuestion: Question | null;
  isRecording: boolean;
  audioMetrics: AudioMetrics;
  liveTips: LiveTip[];
  
  // Actions
  setSession: (session: Session) => void;
  setCurrentQuestion: (question: Question) => void;
  setIsRecording: (recording: boolean) => void;
  updateAudioMetrics: (metrics: Partial<AudioMetrics>) => void;
  addLiveTip: (tip: LiveTip) => void;
  removeLiveTip: (id: string) => void;
  addAnswer: (answer: Answer) => void;
  addFeedback: (feedback: Feedback) => void;
  nextQuestion: () => void;
  resetSession: () => void;
}

export const useInterviewStore = create<InterviewState>((set, get) => ({
  session: null,
  currentQuestion: null,
  isRecording: false,
  audioMetrics: {
    amplitude: 0,
    frequency: 0,
    decibels: 0,
    isRecording: false,
    duration: 0,
  },
  liveTips: [],

  setSession: (session) => set({ session }),
  
  setCurrentQuestion: (question) => set({ currentQuestion: question }),
  
  setIsRecording: (recording) => 
    set((state) => ({
      isRecording: recording,
      audioMetrics: { ...state.audioMetrics, isRecording: recording },
    })),
  
  updateAudioMetrics: (metrics) =>
    set((state) => ({
      audioMetrics: { ...state.audioMetrics, ...metrics },
    })),
  
  addLiveTip: (tip) =>
    set((state) => ({
      liveTips: [...state.liveTips, tip].slice(-3), // Keep only last 3 tips
    })),
  
  removeLiveTip: (id) =>
    set((state) => ({
      liveTips: state.liveTips.filter(tip => tip.id !== id),
    })),
  
  addAnswer: (answer) =>
    set((state) => {
      if (!state.session || !state.currentQuestion) return state;
      
      const updatedQuestions = state.session.questions.map(q =>
        q.id === state.currentQuestion!.id ? { ...q, answer } : q
      );
      
      return {
        session: {
          ...state.session,
          questions: updatedQuestions,
        },
      };
    }),
  
  addFeedback: (feedback) =>
    set((state) => {
      if (!state.session || !state.currentQuestion) return state;
      
      const updatedQuestions = state.session.questions.map(q =>
        q.id === state.currentQuestion!.id ? { ...q, feedback } : q
      );
      
      return {
        session: {
          ...state.session,
          questions: updatedQuestions,
        },
      };
    }),
  
  nextQuestion: () =>
    set((state) => {
      if (!state.session) return state;
      
      const nextIndex = state.session.currentQuestionIndex + 1;
      const nextQuestion = state.session.questions[nextIndex];
      
      return {
        session: {
          ...state.session,
          currentQuestionIndex: nextIndex,
        },
        currentQuestion: nextQuestion || null,
      };
    }),
  
  resetSession: () =>
    set({
      session: null,
      currentQuestion: null,
      isRecording: false,
      liveTips: [],
      audioMetrics: {
        amplitude: 0,
        frequency: 0,
        decibels: 0,
        isRecording: false,
        duration: 0,
      },
    }),
}));