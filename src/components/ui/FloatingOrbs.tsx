import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Orb {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  duration: number;
}

export const FloatingOrbs = () => {
  const [orbs, setOrbs] = useState<Orb[]>([]);

  useEffect(() => {
    const createOrbs = () => {
      const colors = [
        'rgba(124, 58, 237, 0.1)', // violet
        'rgba(20, 184, 166, 0.1)', // teal  
        'rgba(245, 158, 11, 0.1)', // amber
        'rgba(99, 102, 241, 0.1)', // indigo
      ];

      const newOrbs: Orb[] = Array.from({ length: 8 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 200 + 100,
        color: colors[Math.floor(Math.random() * colors.length)],
        duration: Math.random() * 20 + 15,
      }));

      setOrbs(newOrbs);
    };

    createOrbs();
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {orbs.map((orb) => (
        <motion.div
          key={orb.id}
          className="absolute rounded-full"
          style={{
            width: orb.size,
            height: orb.size,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            filter: 'blur(1px)',
          }}
          initial={{
            x: `${orb.x}vw`,
            y: `${orb.y}vh`,
          }}
          animate={{
            x: [`${orb.x}vw`, `${orb.x + 20}vw`, `${orb.x}vw`],
            y: [`${orb.y}vh`, `${orb.y - 15}vh`, `${orb.y + 10}vh`, `${orb.y}vh`],
            scale: [1, 1.1, 0.9, 1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};