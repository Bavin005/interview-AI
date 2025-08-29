import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect } from 'react';

interface ScoreGaugeProps {
  score: number;
  maxScore: number;
  label: string;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
}

export const ScoreGauge = ({ 
  score, 
  maxScore, 
  label, 
  size = 'md',
  color = '#7c3aed' 
}: ScoreGaugeProps) => {
  const percentage = (score / maxScore) * 100;
  const motionValue = useMotionValue(0);
  const pathLength = useTransform(motionValue, [0, 100], [0, 1]);
  const displayScore = useTransform(motionValue, (v) => Math.round((v / 100) * score));

  const sizes = {
    sm: { radius: 30, strokeWidth: 4, fontSize: 'text-lg' },
    md: { radius: 40, strokeWidth: 5, fontSize: 'text-xl' },
    lg: { radius: 50, strokeWidth: 6, fontSize: 'text-2xl' },
  };

  const { radius, strokeWidth, fontSize } = sizes[size];
  const circumference = 2 * Math.PI * radius;
  const center = radius + strokeWidth;

  useEffect(() => {
    const controls = animate(motionValue, percentage, {
      duration: 1.5,
      ease: "easeOut",
    });

    return controls.stop;
  }, [percentage, motionValue]);

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: center * 2, height: center * 2 }}>
        <svg
          width={center * 2}
          height={center * 2}
          className="transform -rotate-90"
        >
          {/* Background circle */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="#374151"
            strokeWidth={strokeWidth}
          />
          
          {/* Progress circle */}
          <motion.circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            style={{
              strokeDashoffset: useTransform(pathLength, [0, 1], [circumference, 0])
            }}
          />
        </svg>
        
        {/* Score display */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span className={`font-bold text-white ${fontSize}`}>
            {displayScore}
          </motion.span>
        </div>
      </div>
      
      <span className="mt-2 text-sm text-slate-300 font-medium">{label}</span>
    </div>
  );
};