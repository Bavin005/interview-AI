import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { InterviewSetup } from './components/interview/InterviewSetup';
import { InterviewSession } from './components/interview/InterviewSession';
import { InterviewSummary } from './components/interview/InterviewSummary';
import { LandingPage } from './components/LandingPage';
import { FloatingOrbs } from './components/ui/FloatingOrbs';
import { useInterviewStore } from './store/interviewStore';
import { Session, Question, InterviewRole, Difficulty } from './types/interview';

type AppState = 'landing' | 'setup' | 'interview' | 'summary';

interface SetupForm {
  role: InterviewRole;
  difficulty: Difficulty;
  jobDescription: string;
  name: string;
  experience: string;
}

function App() {
  const [currentState, setCurrentState] = useState<AppState>('landing');
  const { session, setSession, setCurrentQuestion } = useInterviewStore();

  const handleStartSetup = () => {
    setCurrentState('setup');
  };

  const handleStartInterview = (config: SetupForm) => {
    // Generate mock questions based on role and difficulty
    const questions = generateMockQuestions(config.role, config.difficulty);
    
    const newSession: Session = {
      id: `session-${Date.now()}`,
      userId: 'user-1',
      role: config.role,
      difficulty: config.difficulty,
      jobDescription: config.jobDescription,
      startedAt: new Date(),
      overallScore: 0,
      questions,
      currentQuestionIndex: 0,
      status: 'active',
    };

    setSession(newSession);
    setCurrentQuestion(questions[0]);
    setCurrentState('interview');
  };

  const handleEndInterview = () => {
    setCurrentState('summary');
  };

  const handleStartNewInterview = () => {
    setCurrentState('setup');
  };

  const generateMockQuestions = (role: InterviewRole, difficulty: Difficulty): Question[] => {
    const questionBank = {
      hr: {
        easy: [
          "Tell me about yourself and your career goals.",
          "Why do you want to work for our company?",
          "What are your greatest strengths?",
          "How do you handle stress and pressure?",
          "Where do you see yourself in 5 years?"
        ],
        medium: [
          "Describe a challenging situation at work and how you overcame it.",
          "Tell me about a time you had to work with a difficult team member.",
          "How do you prioritize tasks when everything seems urgent?",
          "Describe a time you failed and what you learned from it.",
          "How do you handle constructive criticism?"
        ],
        hard: [
          "Describe a time you had to make a difficult decision with limited information.",
          "How would you handle a situation where you disagree with your manager?",
          "Tell me about a time you had to influence someone without authority.",
          "Describe a complex project you led and the challenges you faced.",
          "How do you handle competing priorities from different stakeholders?"
        ]
      },
      frontend: {
        easy: [
          "What is the difference between let, const, and var in JavaScript?",
          "Explain the concept of responsive design.",
          "What are the different ways to style a component in React?",
          "How do you handle user input in a React application?",
          "What is the virtual DOM and why is it useful?"
        ],
        medium: [
          "How would you optimize the performance of a React application?",
          "Explain the difference between controlled and uncontrolled components.",
          "How do you handle state management in a complex React application?",
          "Describe how you would implement error boundaries in React.",
          "How do you ensure accessibility in your web applications?"
        ],
        hard: [
          "Design a complex component that needs to handle multiple data sources efficiently.",
          "How would you implement server-side rendering for a React application?",
          "Describe your approach to implementing micro-frontends.",
          "How do you handle real-time updates in a large-scale application?",
          "Explain how you would build a custom React hook for complex state logic."
        ]
      },
      backend: {
        easy: [
          "What is the difference between SQL and NoSQL databases?",
          "Explain the concept of RESTful APIs.",
          "How do you handle errors in your backend applications?",
          "What is the purpose of middleware in web frameworks?",
          "How do you ensure data validation in your APIs?"
        ],
        medium: [
          "How would you design a scalable database schema?",
          "Explain different authentication and authorization strategies.",
          "How do you handle concurrent requests in your applications?",
          "Describe your approach to API versioning.",
          "How do you implement caching strategies effectively?"
        ],
        hard: [
          "Design a distributed system that can handle millions of requests.",
          "How would you implement eventual consistency in a microservices architecture?",
          "Describe your approach to database sharding and replication.",
          "How do you handle data migration in production systems?",
          "Explain how you would implement circuit breakers and fault tolerance."
        ]
      }
    };

    const questions = questionBank[role]?.[difficulty] || questionBank.hr.easy;
    
    return questions.slice(0, 5).map((text, index) => ({
      id: `question-${index}`,
      sessionId: `session-${Date.now()}`,
      text,
      category: role === 'hr' ? 'Behavioral' : 'Technical',
      difficulty,
      askedAt: new Date(),
    }));
  };

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  const pageTransition = {
    duration: 0.4,
    ease: "easeInOut"
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <FloatingOrbs />
      
      <AnimatePresence mode="wait">
        {currentState === 'landing' && (
          <motion.div
            key="landing"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
          >
            <LandingPage onStart={handleStartSetup} />
          </motion.div>
        )}

        {currentState === 'setup' && (
          <motion.div
            key="setup"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
          >
            <InterviewSetup onStart={handleStartInterview} />
          </motion.div>
        )}

        {currentState === 'interview' && (
          <motion.div
            key="interview"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
          >
            <InterviewSession onEnd={handleEndInterview} />
          </motion.div>
        )}

        {currentState === 'summary' && (
          <motion.div
            key="summary"
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
          >
            <InterviewSummary 
              onStartNew={handleStartNewInterview}
              onBackToLanding={() => setCurrentState('landing')}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;