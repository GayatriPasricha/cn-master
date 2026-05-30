import { motion } from 'framer-motion';
import { Trophy, Target, TrendingUp, XCircle, CheckCircle } from 'lucide-react';

export default function ScoreCard({ correct, wrong, total, showDetails = true }) {
  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
  const unanswered = total - correct - wrong;

  const getMessage = () => {
    if (accuracy >= 90) return { text: '🏆 Outstanding! You\'re a CN Master!', color: 'text-emerald-400' };
    if (accuracy >= 75) return { text: '🌟 Great job! Keep pushing!', color: 'text-cyan-400' };
    if (accuracy >= 60) return { text: '💪 Good effort! Room to grow.', color: 'text-amber-400' };
    if (accuracy >= 40) return { text: '📚 Keep studying, you\'ll get there!', color: 'text-orange-400' };
    return { text: '🎯 Don\'t give up! Practice makes perfect!', color: 'text-red-400' };
  };

  const message = getMessage();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-card p-8 max-w-lg mx-auto"
    >
      {/* Accuracy circle */}
      <div className="flex justify-center mb-6">
        <div className="relative w-32 h-32">
          <svg className="w-32 h-32 -rotate-90" viewBox="0 0 128 128">
            <circle
              cx="64" cy="64" r="54"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className="text-gray-800"
            />
            <motion.circle
              cx="64" cy="64" r="54"
              fill="none"
              stroke="url(#scoreGradient)"
              strokeWidth="8"
              strokeDasharray={339.3}
              initial={{ strokeDashoffset: 339.3 }}
              animate={{ strokeDashoffset: 339.3 - (339.3 * accuracy) / 100 }}
              strokeLinecap="round"
              transition={{ duration: 1.5, ease: 'easeOut' }}
            />
            <defs>
              <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              className="text-3xl font-bold text-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {accuracy}%
            </motion.span>
            <span className="text-xs text-gray-400">Accuracy</span>
          </div>
        </div>
      </div>

      {/* Message */}
      <p className={`text-center text-lg font-medium mb-6 ${message.color}`}>
        {message.text}
      </p>

      {/* Stats grid */}
      {showDetails && (
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
            <CheckCircle className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
            <p className="text-2xl font-bold text-emerald-400">{correct}</p>
            <p className="text-xs text-gray-400">Correct</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-red-500/10 border border-red-500/20">
            <XCircle className="w-5 h-5 text-red-400 mx-auto mb-1" />
            <p className="text-2xl font-bold text-red-400">{wrong}</p>
            <p className="text-xs text-gray-400">Wrong</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
            <Target className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
            <p className="text-2xl font-bold text-cyan-400">{total}</p>
            <p className="text-xs text-gray-400">Total</p>
          </div>
        </div>
      )}
    </motion.div>
  );
}
