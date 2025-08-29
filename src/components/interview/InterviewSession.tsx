import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useInterviewStore } from '../../store/interviewStore';
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';
import { QuestionCard } from '../ui/QuestionCard';
import { MicButton } from '../ui/MicButton';
import { WaveformCanvas } from '../ui/WaveformCanvas';
import { LiveTipToast } from '../ui/LiveTipToast';
import { Clock, MessageSquare, SkipForward, Home, CheckCircle } from 'lucide-react';

interface InterviewSessionProps {
  onEnd: () => void;
}

export const InterviewSession = ({ onEnd }: InterviewSessionProps) => {
  const {
    session,
    currentQuestion,
    isRecording,
    liveTips,
    setIsRecording,
    addLiveTip,
    removeLiveTip,
    addAnswer,
    nextQuestion,
    resetSession,
  } = useInterviewStore();

  const { transcript, startListening, stopListening, resetTranscript, isSupported: sttSupported } = useSpeechRecognition();
  const { speak, stop: stopSpeaking, isSpeaking } = useSpeechSynthesis();

  const [timer, setTimer] = useState(0);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [showEndConfirmation, setShowEndConfirmation] = useState(false);

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRecording && startTime) {
      interval = setInterval(() => {
        setTimer(Date.now() - startTime.getTime());
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRecording, startTime]);

  // Monitor speech patterns for live tips
  useEffect(() => {
    if (!transcript || !isRecording) return;

    const words = transcript.split(' ');
    const duration = timer / 1000 / 60; // minutes
    const wpm = duration > 0 ? words.length / duration : 0;

    // Check pace
    if (wpm > 170 && words.length > 10) {
      addLiveTip({
        id: `pace-${Date.now()}`,
        type: 'pace',
        message: 'Try slowing down a bit - you\'re speaking quite fast',
        severity: 'warning',
        timestamp: Date.now(),
      });
    }

    // Check filler words
    const fillerWords = ['um', 'uh', 'like', 'you know', 'actually', 'basically', 'so'];
    const lastWords = words.slice(-5).join(' ').toLowerCase();
    const fillerCount = fillerWords.filter(filler => lastWords.includes(filler)).length;
    
    if (fillerCount >= 2) {
      addLiveTip({
        id: `filler-${Date.now()}`,
        type: 'filler',
        message: 'Try to reduce filler words like "um", "uh"',
        severity: 'info',
        timestamp: Date.now(),
      });
    }

    // Check for very long pauses
    if (isRecording && timer > 10000 && words.length < 3) {
      addLiveTip({
        id: `silence-${Date.now()}`,
        type: 'silence',
        message: 'Take your time, but try to avoid long silences',
        severity: 'info',
        timestamp: Date.now(),
      });
    }
  }, [transcript, timer, isRecording, addLiveTip]);

  const handleStartRecording = () => {
    if (!sttSupported) {
      alert('Speech recognition is not supported in your browser');
      return;
    }

    resetTranscript();
    setStartTime(new Date());
    setTimer(0);
    setIsRecording(true);
    startListening();
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    stopListening();
    
    if (currentQuestion && transcript) {
      const answer = {
        id: `answer-${Date.now()}`,
        questionId: currentQuestion.id,
        transcript,
        durationMs: timer,
        wpm: Math.round(transcript.split(' ').length / (timer / 1000 / 60)) || 0,
        fillerCount: countFillerWords(transcript),
        sentiment: analyzeSentiment(transcript),
        clarityScore: analyzeClarity(transcript),
        structureScore: analyzeStructure(transcript),
        keywordsFound: extractKeywords(transcript),
      };
      
      addAnswer(answer);
    }
  };

  const countFillerWords = (text: string): number => {
    const fillerWords = ['um', 'uh', 'like', 'you know', 'actually', 'basically', 'so', 'i mean'];
    const words = text.toLowerCase().split(/\s+/);
    return fillerWords.reduce((count, filler) => count + words.filter(word => word.includes(filler)).length, 0);
  };

  const analyzeSentiment = (text: string): number => {
    // Simple sentiment analysis - in a real app, use a proper NLP service
    const positiveWords = ['excited', 'passionate', 'love', 'enjoy', 'great', 'excellent', 'amazing', 'wonderful'];
    const negativeWords = ['hate', 'terrible', 'awful', 'bad', 'worst', 'horrible'];
    
    const words = text.toLowerCase().split(/\s+/);
    const positiveCount = positiveWords.reduce((count, word) => count + words.filter(w => w.includes(word)).length, 0);
    const negativeCount = negativeWords.reduce((count, word) => count + words.filter(w => w.includes(word)).length, 0);
    
    return Math.max(0, Math.min(1, 0.5 + (positiveCount - negativeCount) * 0.1));
  };

  const analyzeClarity = (text: string): number => {
    // Simple clarity score based on sentence structure and word choice
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const avgWordsPerSentence = text.split(/\s+/).length / sentences.length;
    
    // Optimal range is 15-20 words per sentence
    const clarityScore = Math.max(0, Math.min(10, 10 - Math.abs(avgWordsPerSentence - 17.5) * 0.2));
    return Math.round(clarityScore * 10) / 10;
  };

  const analyzeStructure = (text: string): number => {
    // Check for STAR method keywords and structure
    const starKeywords = {
      situation: ['situation', 'context', 'background', 'when', 'where'],
      task: ['task', 'responsibility', 'challenge', 'goal', 'objective'],
      action: ['action', 'did', 'implemented', 'created', 'developed', 'managed'],
      result: ['result', 'outcome', 'achieved', 'improved', 'increased', 'reduced']
    };
    
    const lowerText = text.toLowerCase();
    let structureScore = 0;
    
    Object.values(starKeywords).forEach(keywords => {
      if (keywords.some(keyword => lowerText.includes(keyword))) {
        structureScore += 2.5;
      }
    });
    
    return Math.min(10, structureScore);
  };

  const extractKeywords = (text: string): string[] => {
    // Extract relevant keywords based on interview context
    const keywords = ['react', 'javascript', 'typescript', 'node', 'api', 'database', 'team', 'project', 'experience', 'challenge', 'solution'];
    const lowerText = text.toLowerCase();
    return keywords.filter(keyword => lowerText.includes(keyword));
  };

  const handleSpeak = () => {
    if (!currentQuestion) return;
    
    if (isSpeaking) {
      stopSpeaking();
    } else {
      speak(currentQuestion.text);
    }
  };

  const handleNextQuestion = () => {
    if (session && session.currentQuestionIndex < session.questions.length - 1) {
      nextQuestion();
      resetTranscript();
    } else {
      // Interview is complete
      setShowEndConfirmation(true);
    }
  };

  const handleEndInterview = () => {
    onEnd();
  };

  const formatTime = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  if (!session || !currentQuestion) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center text-white">
          <h2 className="text-2xl font-bold mb-4">No active session</h2>
          <p>Please start a new interview session.</p>
        </div>
      </div>
    );
  }

  const isLastQuestion = session.currentQuestionIndex === session.questions.length - 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <LiveTipToast tips={liveTips} onDismiss={removeLiveTip} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="text-white">
            <h1 className="text-2xl font-bold">Interview Practice</h1>
            <p className="text-slate-300">
              Question {session.currentQuestionIndex + 1} of {session.questions.length} • {session.role} • {session.difficulty}
            </p>
          </div>
          
          <div className="flex items-center gap-4 text-white">
            <div className="flex items-center gap-2">
              <Clock size={20} />
              <span className="font-mono">{formatTime(timer)}</span>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowEndConfirmation(true)}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
            >
              <Home size={20} />
            </motion.button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="w-full bg-white/20 rounded-full h-2">
            <motion.div
              className="bg-gradient-to-r from-violet-600 to-purple-600 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ 
                width: `${((session.currentQuestionIndex + 1) / session.questions.length) * 100}%` 
              }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Question Section */}
          <div className="space-y-6">
            <QuestionCard
              question={currentQuestion.text}
              category={currentQuestion.category}
              difficulty={currentQuestion.difficulty}
              onSpeak={handleSpeak}
              isSpeaking={isSpeaking}
            />

            {/* Controls */}
            <div className="flex items-center justify-center gap-4">
              <MicButton
                isRecording={isRecording}
                onStartRecording={handleStartRecording}
                onStopRecording={handleStopRecording}
                size="lg"
              />
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleNextQuestion}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                  isLastQuestion
                    ? 'bg-green-600 hover:bg-green-700 text-white'
                    : 'bg-teal-600 hover:bg-teal-700 text-white'
                }`}
              >
                {isLastQuestion ? <CheckCircle size={20} /> : <SkipForward size={20} />}
                {isLastQuestion ? 'Finish Interview' : 'Next Question'}
              </motion.button>
            </div>
          </div>

          {/* Answer Section */}
          <div className="space-y-6">
            <WaveformCanvas 
              isRecording={isRecording}
              amplitude={Math.random() * 0.8 + 0.2}
            />

            {/* Transcript */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20 min-h-[200px]"
            >
              <div className="flex items-center gap-2 mb-4">
                <MessageSquare size={20} className="text-white" />
                <h3 className="text-white font-semibold">Your Answer</h3>
                {isRecording && (
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                )}
              </div>
              
              <div className="text-slate-300 leading-relaxed">
                {transcript || (
                  <p className="italic text-slate-400">
                    {isRecording 
                      ? 'Listening... Start speaking your answer.' 
                      : 'Click the mic to start recording your answer.'
                    }
                  </p>
                )}
              </div>
            </motion.div>

            {/* Quick Stats */}
            {transcript && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-3 gap-4 text-center"
              >
                <div className="bg-white/10 rounded-lg p-3 border border-white/20">
                  <div className="text-xl font-bold text-white">
                    {transcript.split(' ').length}
                  </div>
                  <div className="text-xs text-slate-300">Words</div>
                </div>
                
                <div className="bg-white/10 rounded-lg p-3 border border-white/20">
                  <div className="text-xl font-bold text-white">
                    {Math.round(transcript.split(' ').length / (timer / 1000 / 60)) || 0}
                  </div>
                  <div className="text-xs text-slate-300">WPM</div>
                </div>
                
                <div className="bg-white/10 rounded-lg p-3 border border-white/20">
                  <div className="text-xl font-bold text-white">
                    {formatTime(timer)}
                  </div>
                  <div className="text-xs text-slate-300">Duration</div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* End Confirmation Modal */}
      <AnimatePresence>
        {showEndConfirmation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 max-w-md w-full"
            >
              <h3 className="text-2xl font-bold text-white mb-4">End Interview?</h3>
              <p className="text-slate-300 mb-6">
                {isLastQuestion 
                  ? 'Congratulations! You\'ve completed all questions. Ready to see your results?'
                  : 'Are you sure you want to end the interview early? You can review your answers and get feedback.'
                }
              </p>
              
              <div className="flex gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleEndInterview}
                  className="flex-1 bg-gradient-to-r from-violet-600 to-purple-600 text-white py-3 rounded-lg font-semibold"
                >
                  {isLastQuestion ? 'View Results' : 'End Interview'}
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowEndConfirmation(false)}
                  className="flex-1 bg-white/10 text-white py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors"
                >
                  Continue
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};