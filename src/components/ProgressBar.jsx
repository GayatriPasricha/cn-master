import { motion } from 'framer-motion';

export default function ProgressBar({ value, max, className = '', color = 'cyan' }) {
  const percentage = max > 0 ? Math.round((value / max) * 100) : 0;

  const colorMap = {
    cyan: 'from-cyan-500 to-cyan-400',
    violet: 'from-violet-500 to-violet-400',
    emerald: 'from-emerald-500 to-emerald-400',
    amber: 'from-amber-500 to-amber-400',
    red: 'from-red-500 to-red-400',
    gradient: 'from-cyan-500 via-violet-500 to-emerald-500',
  };

  return (
    <div className={`w-full ${className}`}>
      <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${colorMap[color] || colorMap.cyan}`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
