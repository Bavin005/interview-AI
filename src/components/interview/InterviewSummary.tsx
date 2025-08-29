import { motion } from 'framer-motion';
import { useInterviewStore } from '../../store/interviewStore';
import { ScoreGauge } from '../ui/ScoreGauge';
import { 
  Trophy, 
  Download, 
  RefreshCw, 
  Home, 
  TrendingUp, 
  MessageCircle, 
  Mic, 
  Clock,
  Target,
  Star,
  Award,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useState } from 'react';

interface InterviewSummaryProps {
  onStartNew: () => void;
  onBackToLanding: () => void;
}

export const InterviewSummary = ({ onStartNew, onBackToLanding }: InterviewSummaryProps) => {
  const { session } = useInterviewStore();
  const [selectedQuestion, setSelectedQuestion] = useState(0);

  if (!session) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center text-white">
          <h2 className="text-2xl font-bold mb-4">No session data available</h2>
          <p>Please start a new interview session.</p>
        </div>
      </div>
    );
  }

  // Calculate overall scores
  const answeredQuestions = session.questions.filter(q => q.answer);
  const totalAnswers = answeredQuestions.length;
  
  const averageScores = {
    content: answeredQuestions.reduce((acc, q) => acc + (q.answer?.clarityScore || 0), 0) / totalAnswers || 0,
    delivery: answeredQuestions.reduce((acc, q) => acc + (8 - (q.answer?.fillerCount || 0) * 0.5), 0) / totalAnswers || 0,
    communication: answeredQuestions.reduce((acc, q) => acc + ((q.answer?.sentiment || 0) * 10), 0) / totalAnswers || 0,
    overall: 0,
  };

  averageScores.overall = (averageScores.content + averageScores.delivery + averageScores.communication) / 3;

  const totalDuration = answeredQuestions.reduce((acc, q) => acc + (q.answer?.durationMs || 0), 0);
  const totalWords = answeredQuestions.reduce((acc, q) => acc + (q.answer?.transcript?.split(' ').length || 0), 0);
  const averageWPM = answeredQuestions.reduce((acc, q) => acc + (q.answer?.wpm || 0), 0) / totalAnswers || 0;
  const totalFillers = answeredQuestions.reduce((acc, q) => acc + (q.answer?.fillerCount || 0), 0);

  const formatDuration = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}m ${seconds}s`;
  };

  const getScoreColor = (score: number) => {
    if (score >= 8) return 'text-green-400';
    if (score >= 6) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 8) return 'Excellent';
    if (score >= 6) return 'Good';
    if (score >= 4) return 'Fair';
    return 'Needs Improvement';
  };

  const generateFeedbackTips = () => {
    const tips = [];
    
    if (averageScores.content < 6) {
      tips.push('Focus on providing more specific examples and concrete details in your answers');
    }
    if (averageScores.delivery < 6) {
      tips.push('Work on reducing filler words and maintaining a steady speaking pace');
    }
    if (averageScores.communication < 6) {
      tips.push('Practice speaking with more confidence and enthusiasm');
    }
    if (averageWPM > 170) {
      tips.push('Try to slow down your speech for better clarity');
    }
    if (averageWPM < 120) {
      tips.push('Consider speaking a bit faster to maintain engagement');
    }
    if (totalFillers / totalAnswers > 5) {
      tips.push('Practice eliminating filler words like "um", "uh", and "like"');
    }

    return tips;
  };

  const feedbackTips = generateFeedbackTips();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="w-20 h-20 bg-gradient-to-r from-violet-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Trophy size={40} className="text-white" />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-white mb-4"
          >
            Interview Complete!
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-300 mb-2"
          >
            {session.role} • {session.difficulty} • {totalAnswers} questions answered
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className={`text-2xl font-bold ${getScoreColor(averageScores.overall)} mb-2`}
          >
            Overall Score: {averageScores.overall.toFixed(1)}/10 ({getScoreLabel(averageScores.overall)})
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Scores Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <Award className="text-violet-400" />
              Performance Scores
            </h2>
            
            <div className="grid grid-cols-2 gap-6">
              <ScoreGauge
                score={averageScores.content}
                maxScore={10}
                label="Content"
                color="#7c3aed"
              />
              <ScoreGauge
                score={averageScores.delivery}
                maxScore={10}
                label="Delivery"
                color="#14b8a6"
              />
              <ScoreGauge
                score={averageScores.communication}
                maxScore={10}
                label="Communication"
                color="#f59e0b"
              />
              <ScoreGauge
                score={averageScores.overall}
                maxScore={10}
                label="Overall"
                color="#ef4444"
              />
            </div>
          </motion.div>

          {/* Statistics */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <TrendingUp className="text-teal-400" />
              Key Metrics
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                <div className="flex items-center gap-3">
                  <Clock className="text-violet-400" />
                  <span className="text-white">Total Duration</span>
                </div>
                <span className="text-slate-300 font-mono">{formatDuration(totalDuration)}</span>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                <div className="flex items-center gap-3">
                  <MessageCircle className="text-teal-400" />
                  <span className="text-white">Words Spoken</span>
                </div>
                <span className="text-slate-300 font-mono">{totalWords}</span>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                <div className="flex items-center gap-3">
                  <Mic className="text-amber-400" />
                  <span className="text-white">Average WPM</span>
                </div>
                <span className="text-slate-300 font-mono">{Math.round(averageWPM)}</span>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                <div className="flex items-center gap-3">
                  <Target className="text-rose-400" />
                  <span className="text-white">Filler Words</span>
                </div>
                <span className="text-slate-300 font-mono">{totalFillers}</span>
              </div>
            </div>
          </motion.div>

          {/* Feedback & Tips */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
          >
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <Star className="text-amber-400" />
              Improvement Tips
            </h2>
            
            <div className="space-y-3">
              {feedbackTips.length > 0 ? (
                feedbackTips.map((tip, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="flex items-start gap-3 p-3 bg-white/5 rounded-lg"
                  >
                    <AlertCircle size={20} className="text-amber-400 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-300 text-sm leading-relaxed">{tip}</span>
                  </motion.div>
                ))
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="flex items-center gap-3 p-4 bg-green-500/20 rounded-lg border border-green-500/30"
                >
                  <CheckCircle2 className="text-green-400" />
                  <span className="text-green-300">Excellent performance! Keep up the great work.</span>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Questions Review */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Question Review</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Question List */}
            <div className="space-y-2">
              {session.questions.map((question, index) => (
                <motion.button
                  key={question.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedQuestion(index)}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    selectedQuestion === index
                      ? 'bg-violet-600 text-white'
                      : 'bg-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <div className="font-medium">Question {index + 1}</div>
                  <div className="text-sm opacity-75">
                    {question.answer ? 'Answered' : 'Skipped'}
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Selected Question Details */}
            <div className="lg:col-span-3">
              {session.questions[selectedQuestion] && (
                <div className="space-y-4">
                  <div className="bg-white/5 rounded-lg p-4">
                    <h3 className="text-white font-semibold mb-2">Question</h3>
                    <p className="text-slate-300">{session.questions[selectedQuestion].text}</p>
                  </div>
                  
                  {session.questions[selectedQuestion].answer && (
                    <div className="bg-white/5 rounded-lg p-4">
                      <h3 className="text-white font-semibold mb-2">Your Answer</h3>
                      <p className="text-slate-300 leading-relaxed">
                        {session.questions[selectedQuestion].answer!.transcript}
                      </p>
                      
                      <div className="grid grid-cols-3 gap-4 mt-4">
                        <div className="text-center">
                          <div className="text-lg font-bold text-white">
                            {session.questions[selectedQuestion].answer!.wpm}
                          </div>
                          <div className="text-xs text-slate-400">WPM</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-white">
                            {formatDuration(session.questions[selectedQuestion].answer!.durationMs)}
                          </div>
                          <div className="text-xs text-slate-400">Duration</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-white">
                            {session.questions[selectedQuestion].answer!.fillerCount}
                          </div>
                          <div className="text-xs text-slate-400">Fillers</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-wrap justify-center gap-4 mt-8"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 px-6 py-3 bg-white/10 text-white rounded-lg font-semibold hover:bg-white/20 transition-colors"
          >
            <Download size={20} />
            Download Report
          </motion.button>
          
          <motion.button
            onClick={onStartNew}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg font-semibold shadow-lg shadow-teal-500/25"
          >
            <RefreshCw size={20} />
            Practice Again
          </motion.button>
          
          <motion.button
            onClick={onBackToLanding}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-lg font-semibold shadow-lg shadow-violet-500/25"
          >
            <Home size={20} />
            Back to Home
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};