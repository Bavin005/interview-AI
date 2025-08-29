import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';

interface QuestionCardProps {
  question: string;
  category: string;
  difficulty: string;
  onSpeak: () => void;
  isSpeaking: boolean;
}

export const QuestionCard = ({
  question,
  category,
  difficulty,
  onSpeak,
  isSpeaking,
}: QuestionCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const difficultyColors = {
    easy: 'bg-green-100 text-green-800 border-green-200',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    hard: 'bg-red-100 text-red-800 border-red-200',
  };

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -20, opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="relative bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-2xl"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-full text-sm font-medium bg-violet-100 text-violet-800 border border-violet-200">
            {category}
          </span>
          <span className={`px-3 py-1 rounded-full text-sm font-medium border ${
            difficultyColors[difficulty as keyof typeof difficultyColors]
          }`}>
            {difficulty}
          </span>
        </div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onSpeak}
          className={`p-2 rounded-full transition-colors ${
            isSpeaking 
              ? 'bg-red-500 text-white' 
              : 'bg-white/20 text-white hover:bg-white/30'
          }`}
        >
          {isSpeaking ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </motion.button>
      </div>

      {/* Question text */}
      <motion.div
        animate={isSpeaking ? { scale: [1, 1.02, 1] } : {}}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <p className="text-lg text-white leading-relaxed font-medium">
          {question}
        </p>
      </motion.div>

      {/* Decorative elements */}
      <motion.div
        className="absolute -top-1 -right-1 w-4 h-4 bg-violet-400 rounded-full"
        animate={isHovered ? { scale: [1, 1.2, 1] } : {}}
        transition={{ duration: 1, repeat: Infinity }}
      />
      
      <motion.div
        className="absolute -bottom-1 -left-1 w-3 h-3 bg-teal-400 rounded-full"
        animate={isHovered ? { scale: [1, 1.3, 1] } : {}}
        transition={{ duration: 1.2, repeat: Infinity, delay: 0.2 }}
      />
    </motion.div>
  );
};