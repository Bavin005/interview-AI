import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Info, X } from 'lucide-react';
import { LiveTip } from '../../types/interview';

interface LiveTipToastProps {
  tips: LiveTip[];
  onDismiss: (id: string) => void;
}

export const LiveTipToast = ({ tips, onDismiss }: LiveTipToastProps) => {
  const getIcon = (type: LiveTip['type']) => {
    switch (type) {
      case 'pace': return AlertTriangle;
      case 'silence': return Info;
      case 'volume': return AlertTriangle;
      case 'filler': return AlertTriangle;
      default: return Info;
    }
  };

  const getColor = (severity: LiveTip['severity']) => {
    return severity === 'warning' 
      ? 'bg-amber-500 border-amber-400' 
      : 'bg-blue-500 border-blue-400';
  };

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      <AnimatePresence>
        {tips.map((tip) => {
          const Icon = getIcon(tip.type);
          return (
            <motion.div
              key={tip.id}
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 300, opacity: 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 18 }}
              className={`
                flex items-center gap-3 p-4 rounded-lg shadow-lg
                backdrop-blur-sm border text-white max-w-sm
                ${getColor(tip.severity)}
              `}
            >
              <Icon size={20} className="flex-shrink-0" />
              <p className="text-sm font-medium flex-1">{tip.message}</p>
              <button
                onClick={() => onDismiss(tip.id)}
                className="flex-shrink-0 p-1 hover:bg-white/20 rounded"
              >
                <X size={16} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};