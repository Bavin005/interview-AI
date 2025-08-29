import { motion } from 'framer-motion';
import { Mic, MicOff, Square } from 'lucide-react';
import { useState, useEffect } from 'react';

interface MicButtonProps {
  isRecording: boolean;
  onStartRecording: () => void;
  onStopRecording: () => void;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const MicButton = ({
  isRecording,
  onStartRecording,
  onStopRecording,
  disabled = false,
  size = 'md',
}: MicButtonProps) => {
  const [ripples, setRipples] = useState<Array<{ id: number; timestamp: number }>>([]);

  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-20 h-20',
  };

  const iconSizes = {
    sm: 20,
    md: 24,
    lg: 28,
  };

  useEffect(() => {
    if (isRecording) {
      const interval = setInterval(() => {
        const newRipple = { id: Date.now(), timestamp: Date.now() };
        setRipples(prev => [...prev, newRipple].slice(-3));
        
        // Remove ripple after animation
        setTimeout(() => {
          setRipples(prev => prev.filter(r => r.id !== newRipple.id));
        }, 1500);
      }, 800);

      return () => clearInterval(interval);
    }
  }, [isRecording]);

  const handleClick = () => {
    if (disabled) return;
    
    if (isRecording) {
      onStopRecording();
    } else {
      onStartRecording();
    }
  };

  return (
    <div className="relative flex items-center justify-center">
      {/* Ripple effects */}
      {ripples.map((ripple) => (
        <motion.div
          key={ripple.id}
          className="absolute rounded-full border-2 border-violet-400"
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: 2.5, opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{
            width: size === 'lg' ? 80 : size === 'md' ? 64 : 48,
            height: size === 'lg' ? 80 : size === 'md' ? 64 : 48,
          }}
        />
      ))}

      {/* Main button */}
      <motion.button
        className={`
          ${sizeClasses[size]} rounded-full
          flex items-center justify-center
          transition-all duration-200
          ${disabled 
            ? 'bg-gray-300 cursor-not-allowed' 
            : isRecording 
              ? 'bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/25' 
              : 'bg-violet-600 hover:bg-violet-700 shadow-lg shadow-violet-500/25'
          }
        `}
        whileHover={disabled ? {} : { scale: 1.05 }}
        whileTap={disabled ? {} : { scale: 0.95 }}
        animate={isRecording ? {
          boxShadow: [
            '0 0 0 0px rgba(239, 68, 68, 0.5)',
            '0 0 0 8px rgba(239, 68, 68, 0)',
            '0 0 0 0px rgba(239, 68, 68, 0)',
          ]
        } : {}}
        transition={isRecording ? {
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut"
        } : {}}
        onClick={handleClick}
      >
        {isRecording ? (
          <Square size={iconSizes[size]} className="text-white fill-current" />
        ) : (
          <Mic size={iconSizes[size]} className="text-white" />
        )}
      </motion.button>

      {/* Status indicator */}
      <motion.div
        className={`
          absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white
          ${isRecording ? 'bg-red-500' : 'bg-green-500'}
        `}
        animate={isRecording ? { scale: [1, 1.2, 1] } : {}}
        transition={{ duration: 1, repeat: Infinity }}
      />
    </div>
  );
};