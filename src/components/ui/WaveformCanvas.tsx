import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface WaveformCanvasProps {
  audioContext?: AudioContext;
  analyzer?: AnalyserNode;
  isRecording: boolean;
  amplitude?: number;
}

export const WaveformCanvas = ({ 
  audioContext, 
  analyzer, 
  isRecording, 
  amplitude = 0 
}: WaveformCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    const draw = () => {
      if (!isRecording) {
        // Draw static waveform when not recording
        ctx.fillStyle = '#1f2937';
        ctx.fillRect(0, 0, width, height);
        
        ctx.strokeStyle = '#6b7280';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, height / 2);
        ctx.lineTo(width, height / 2);
        ctx.stroke();
        return;
      }

      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, width, height);

      if (analyzer) {
        // Real audio analysis
        const bufferLength = analyzer.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        analyzer.getByteTimeDomainData(dataArray);

        ctx.strokeStyle = '#7c3aed';
        ctx.lineWidth = 2;
        ctx.beginPath();

        const sliceWidth = width / bufferLength;
        let x = 0;

        for (let i = 0; i < bufferLength; i++) {
          const v = dataArray[i] / 128.0;
          const y = (v * height) / 2;

          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }

          x += sliceWidth;
        }

        ctx.stroke();
      } else {
        // Simulated waveform using amplitude
        ctx.strokeStyle = '#7c3aed';
        ctx.lineWidth = 2;
        ctx.beginPath();

        const points = 100;
        const step = width / points;
        
        for (let i = 0; i <= points; i++) {
          const x = i * step;
          const baseY = height / 2;
          const waveHeight = (amplitude || Math.random()) * height * 0.3;
          const frequency = 0.02;
          const y = baseY + Math.sin(i * frequency + Date.now() * 0.005) * waveHeight;
          
          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.stroke();
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    if (isRecording) {
      draw();
    } else {
      draw(); // Draw once for static state
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [analyzer, isRecording, amplitude]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative bg-slate-900/50 backdrop-blur-sm rounded-lg p-4 border border-slate-700"
    >
      <canvas
        ref={canvasRef}
        width={400}
        height={100}
        className="w-full h-full rounded"
      />
      
      {isRecording && (
        <div className="absolute top-2 right-2 flex items-center gap-2">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          <span className="text-xs text-white font-medium">Recording</span>
        </div>
      )}
    </motion.div>
  );
};