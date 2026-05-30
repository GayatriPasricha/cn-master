import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Clock, Pause, Play } from 'lucide-react';

export default function Timer({ initialSeconds = 600, onTimeUp }) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isPaused, setIsPaused] = useState(false);
  // Keep a stable ref to onTimeUp so we don't restart the interval when it changes
  const onTimeUpRef = useRef(onTimeUp);
  useEffect(() => { onTimeUpRef.current = onTimeUp; }, [onTimeUp]);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setSeconds(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          // Call via ref so we don't need onTimeUp in the dep array
          setTimeout(() => onTimeUpRef.current?.(), 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPaused]); // ← only re-run when paused state changes, not every second

  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const progress = (seconds / initialSeconds) * 100;
  const isLow = seconds < 60;
  const isCritical = seconds < 30;

  return (
    <div className="flex items-center gap-3">
      {/* Circular progress ring */}
      <div className="relative w-10 h-10">
        <svg className="w-10 h-10 -rotate-90" viewBox="0 0 40 40">
          <circle
            cx="20" cy="20" r="17"
            fill="none" stroke="currentColor" strokeWidth="2.5"
            className="text-gray-800"
          />
          <motion.circle
            cx="20" cy="20" r="17"
            fill="none" stroke="currentColor" strokeWidth="2.5"
            strokeDasharray={106.8}
            strokeDashoffset={106.8 - (106.8 * progress) / 100}
            strokeLinecap="round"
            className={isCritical ? 'text-red-500' : isLow ? 'text-amber-500' : 'text-cyan-500'}
            transition={{ duration: 0.8 }}
          />
        </svg>
        <Clock className={`w-4 h-4 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${
          isCritical ? 'text-red-400' : isLow ? 'text-amber-400' : 'text-cyan-400'
        }`} />
      </div>

      {/* Time display */}
      <span className={`font-mono text-lg font-bold tabular-nums ${
        isCritical ? 'text-red-400 animate-pulse' : isLow ? 'text-amber-400' : 'text-gray-200'
      }`}>
        {String(minutes).padStart(2, '0')}:{String(secs).padStart(2, '0')}
      </span>

      {/* Pause / Resume */}
      <button
        onClick={() => setIsPaused(p => !p)}
        className="p-1.5 rounded-lg hover:bg-gray-800 transition-colors"
        title={isPaused ? 'Resume timer' : 'Pause timer'}
      >
        {isPaused
          ? <Play  className="w-4 h-4 text-emerald-400" />
          : <Pause className="w-4 h-4 text-gray-400" />}
      </button>
    </div>
  );
}
