import { useEffect, useRef, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RotateCcw,
  Home,
  BookOpen,
  AlertTriangle,
  Clock,
  Layers,
  Zap,
  Sparkles,
} from 'lucide-react';
import ScoreCard from '@/components/ScoreCard';
import { useApp } from '@/context/AppContext';

/* ─── confetti particle generator ─── */
function generateParticles(count = 40) {
  const colors = [
    '#06b6d4', // cyan-500
    '#8b5cf6', // violet-500
    '#10b981', // emerald-500
    '#f59e0b', // amber-500
    '#ec4899', // pink-500
    '#3b82f6', // blue-500
  ];
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100 - 50,            // spread horizontally ±50vw
    y: -(Math.random() * 60 + 40),           // fly upward 40‑100vh
    rotate: Math.random() * 720 - 360,
    scale: Math.random() * 0.6 + 0.4,
    color: colors[Math.floor(Math.random() * colors.length)],
    delay: Math.random() * 0.4,
    duration: Math.random() * 1.2 + 1.5,
    size: Math.random() * 6 + 4,             // 4‑10px dots
  }));
}

/* ─── Confetti component ─── */
function Confetti() {
  const particles = useMemo(() => generateParticles(50), []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            left: '50%',
            top: '50%',
          }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
          animate={{
            x: `${p.x}vw`,
            y: `${p.y}vh`,
            opacity: [1, 1, 0],
            scale: [0, p.scale, p.scale * 0.5],
            rotate: p.rotate,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  );
}

/* ─── Results page ─── */
export default function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const { dispatch } = useApp();
  const savedRef = useRef(false);

  const {
    correct = 0,
    wrong = 0,
    total = 0,
    topic = null,
    mode = 'practice',
    time = null,
    timeSpent = null,
  } = location.state || {};

  // MockTest sends timeSpent, other modes may send time
  const elapsed = timeSpent ?? time;


  const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
  const showConfetti = accuracy >= 80 && total > 0;

  /* save session once */
  useEffect(() => {
    if (savedRef.current || total === 0) return;
    savedRef.current = true;
    dispatch({
      type: 'ADD_SESSION',
      payload: {
        date: new Date().toISOString(),
        correct,
        wrong,
        total,
        mode,
        topic,
      },
    });
  }, [correct, wrong, total, mode, topic, dispatch]);

  /* guard: no state passed */
  if (!location.state || total === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-4 pt-20">
        <AlertTriangle className="w-12 h-12 text-amber-400" />
        <p className="text-gray-400 text-center">
          No session data found. Start a practice session first.
        </p>
        <button
          onClick={() => navigate('/')}
          className="px-5 py-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 transition-colors"
        >
          Go Home
        </button>
      </div>
    );
  }

  /* derive back‑route for "Try Again" */
  const tryAgainRoute =
    mode === 'mock'
      ? '/mock-test'
      : topic
        ? `/practice/${encodeURIComponent(topic)}`
        : '/topics';

  const modeLabel =
    mode === 'mock' ? 'Mock Test' : mode === 'practice' ? 'Practice' : mode;

  return (
    <div className="min-h-screen px-4 pt-24 pb-16 max-w-2xl mx-auto">
      {/* confetti */}
      <AnimatePresence>{showConfetti && <Confetti />}</AnimatePresence>

      {/* heading */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
          Session Complete
        </h1>
        <p className="text-gray-500 text-sm">
          Here's how you performed
        </p>
      </motion.div>

      {/* Score Card */}
      <ScoreCard correct={correct} wrong={wrong} total={total} />

      {/* Session details */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-5 mt-6"
      >
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
          Session Details
        </h2>

        <div className="grid grid-cols-2 gap-4">
          {/* Mode */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-violet-500/10 flex items-center justify-center">
              <Layers className="w-4 h-4 text-violet-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Mode</p>
              <p className="text-sm font-medium text-white">{modeLabel}</p>
            </div>
          </div>

          {/* Topic */}
          {topic && (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                <BookOpen className="w-4 h-4 text-cyan-400" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Topic</p>
                <p className="text-sm font-medium text-white truncate max-w-[140px]">
                  {topic}
                </p>
              </div>
            </div>
          )}

          {/* Time (mock tests) */}
          {elapsed != null && (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center">
                <Clock className="w-4 h-4 text-amber-400" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Time</p>
                <p className="text-sm font-medium text-white">
                  {Math.floor(elapsed / 60)}m {elapsed % 60}s
                </p>
              </div>
            </div>
          )}

          {/* Speed */}
          {elapsed != null && total > 0 && (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <Zap className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Avg / Question</p>
                <p className="text-sm font-medium text-white">
                  {Math.round(elapsed / total)}s
                </p>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Achievement banner for high accuracy */}
      {accuracy >= 80 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-violet-500/10 border border-emerald-500/20 flex items-center gap-3"
        >
          <Sparkles className="w-6 h-6 text-emerald-400 flex-shrink-0" />
          <p className="text-sm text-emerald-300 font-medium">
            {accuracy >= 95
              ? 'Flawless performance! You truly are a CN Master! 🏆'
              : accuracy >= 90
                ? "Excellent work! You're mastering this material! 🌟"
                : 'Great job! Keep this momentum going! 💪'}
          </p>
        </motion.div>
      )}

      {/* Action buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-2 gap-3 mt-8"
      >
        <button
          onClick={() => navigate(tryAgainRoute)}
          className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 transition-all text-sm font-medium"
        >
          <RotateCcw className="w-4 h-4" />
          Try Again
        </button>

        <button
          onClick={() => navigate('/wrong-questions')}
          className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-all text-sm font-medium"
        >
          <AlertTriangle className="w-4 h-4" />
          Review Wrong
        </button>

        <button
          onClick={() => navigate('/topics')}
          className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-violet-500/10 border border-violet-500/30 text-violet-400 hover:bg-violet-500/20 transition-all text-sm font-medium"
        >
          <BookOpen className="w-4 h-4" />
          Weak Topics
        </button>

        <button
          onClick={() => navigate('/')}
          className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 transition-all text-sm font-medium"
        >
          <Home className="w-4 h-4" />
          Go Home
        </button>
      </motion.div>
    </div>
  );
}
