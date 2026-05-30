import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart3,
  Target,
  CheckCircle,
  XCircle,
  TrendingDown,
  TrendingUp,
  Award,
  Flame,
  Trash2,
  AlertTriangle,
  Clock,
  Layers,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import {
  questions,
  topics,
  TOPIC_ICONS,
  TOPIC_COLORS,
  getQuestionsByTopic,
} from '@/data/questions';
import ProgressBar from '@/components/ProgressBar';

/* ─── small stat card ─── */
function StatCard({ icon: Icon, label, value, accent, delay = 0 }) {
  const accents = {
    cyan:    'bg-cyan-500/10 border-cyan-500/20 text-cyan-400',
    emerald: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
    red:     'bg-red-500/10 border-red-500/20 text-red-400',
    violet:  'bg-violet-500/10 border-violet-500/20 text-violet-400',
    amber:   'bg-amber-500/10 border-amber-500/20 text-amber-400',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.35 }}
      className={`glass-card p-5 flex flex-col items-center gap-2 ${accents[accent]} border`}
    >
      <Icon className="w-5 h-5" />
      <p className="text-2xl sm:text-3xl font-bold text-white">{value}</p>
      <p className="text-xs text-gray-400">{label}</p>
    </motion.div>
  );
}

/* ─── highlight card (strongest / weakest / most attempted) ─── */
function HighlightCard({ title, topic, stat, icon: Icon, accentClass, borderClass, delay = 0 }) {
  const topicIcon = TOPIC_ICONS[topic] || '📚';
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.35 }}
      className={`glass-card p-5 border ${borderClass}`}
    >
      <div className="flex items-center gap-2 mb-3">
        <Icon className={`w-4 h-4 ${accentClass}`} />
        <h3 className={`text-xs font-semibold uppercase tracking-wider ${accentClass}`}>
          {title}
        </h3>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-2xl">{topicIcon}</span>
        <div className="min-w-0">
          <p className="text-sm font-medium text-white truncate">{topic}</p>
          <p className="text-xs text-gray-500">{stat}</p>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Reset confirmation modal ─── */
function ResetModal({ open, onConfirm, onCancel }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onCancel}
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative glass-card p-6 max-w-sm w-full"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Reset Progress?</h3>
                <p className="text-xs text-gray-500">This can't be undone.</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-6">
              All your attempted questions, scores, bookmarks, and session history will be permanently deleted.
            </p>
            <div className="flex gap-3">
              <button
                onClick={onCancel}
                className="flex-1 px-4 py-2.5 rounded-xl bg-gray-800 border border-gray-700/50 text-gray-300 hover:bg-gray-700 transition-colors text-sm font-medium"
              >
                Cancel
              </button>
              <button
                onClick={onConfirm}
                className="flex-1 px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-colors text-sm font-medium"
              >
                Reset Everything
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ──────────────── Dashboard page ──────────────── */
export default function Dashboard() {
  const { state, dispatch } = useApp();
  const [showReset, setShowReset] = useState(false);

  /* ── overall stats ── */
  const totalAttempted = state.attempted.size;
  const totalCorrect = state.correct.size;
  const totalWrong = state.wrong.size;
  const overallAccuracy =
    totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;

  /* ── topic rows sorted by accuracy (weakest first) ── */
  const topicRows = useMemo(() => {
    return topics
      .map((t) => {
        const stats = state.topicStats[t] || { attempted: 0, correct: 0, wrong: 0 };
        const total = getQuestionsByTopic(t).length;
        const accuracy = stats.attempted > 0 ? Math.round((stats.correct / stats.attempted) * 100) : -1;
        return { topic: t, ...stats, total, accuracy };
      })
      .sort((a, b) => {
        // unattempted at the bottom
        if (a.accuracy === -1 && b.accuracy === -1) return 0;
        if (a.accuracy === -1) return 1;
        if (b.accuracy === -1) return -1;
        return a.accuracy - b.accuracy;
      });
  }, [state.topicStats]);

  /* ── highlight derivations ── */
  const attemptedRows = topicRows.filter((r) => r.attempted > 0);
  const weakest = attemptedRows.length > 0 ? attemptedRows[0] : null;
  const strongest =
    attemptedRows.length > 0 ? attemptedRows[attemptedRows.length - 1] : null;
  const mostAttempted =
    attemptedRows.length > 0
      ? [...attemptedRows].sort((a, b) => b.attempted - a.attempted)[0]
      : null;

  /* ── recent sessions (last 10) ── */
  const recentSessions = (state.sessionHistory || []).slice(0, 10);

  /* ── reset handler ── */
  const handleReset = () => {
    dispatch({ type: 'RESET_PROGRESS' });
    setShowReset(false);
  };

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06 } },
  };

  return (
    <div className="min-h-screen px-4 pt-24 pb-16 max-w-5xl mx-auto">
      <ResetModal
        open={showReset}
        onConfirm={handleReset}
        onCancel={() => setShowReset(false)}
      />

      {/* ── Header ── */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-8 gap-3"
      >
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold gradient-text mb-1">
            Dashboard
          </h1>
          <p className="text-gray-500 text-sm">
            Track your computer‑networks mastery
          </p>
        </div>
        <span className="text-xs text-gray-600">
          {questions.length} total questions · {topics.length} topics
        </span>
      </motion.div>

      {/* ── Overall Stats Row ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        <StatCard icon={Target}       label="Attempted"  value={totalAttempted}        accent="cyan"    delay={0.05} />
        <StatCard icon={BarChart3}     label="Accuracy"   value={`${overallAccuracy}%`} accent="violet"  delay={0.10} />
        <StatCard icon={CheckCircle}   label="Correct"    value={totalCorrect}          accent="emerald" delay={0.15} />
        <StatCard icon={XCircle}       label="Wrong"      value={totalWrong}            accent="red"     delay={0.20} />
      </div>

      {/* ── Highlight Cards ── */}
      {attemptedRows.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
          {weakest && (
            <HighlightCard
              title="Weakest Topic"
              topic={weakest.topic}
              stat={`${weakest.accuracy}% accuracy · ${weakest.attempted} attempted`}
              icon={TrendingDown}
              accentClass="text-red-400"
              borderClass="border-red-500/20"
              delay={0.25}
            />
          )}
          {strongest && (
            <HighlightCard
              title="Strongest Topic"
              topic={strongest.topic}
              stat={`${strongest.accuracy}% accuracy · ${strongest.attempted} attempted`}
              icon={TrendingUp}
              accentClass="text-emerald-400"
              borderClass="border-emerald-500/20"
              delay={0.30}
            />
          )}
          {mostAttempted && (
            <HighlightCard
              title="Most Practiced"
              topic={mostAttempted.topic}
              stat={`${mostAttempted.attempted} questions attempted`}
              icon={Flame}
              accentClass="text-amber-400"
              borderClass="border-amber-500/20"
              delay={0.35}
            />
          )}
        </div>
      )}

      {/* ── Topic‑wise Performance ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-5 sm:p-6 mb-8"
      >
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-5">
          Topic‑wise Performance
        </h2>

        <div className="space-y-4">
          {topicRows.map((row, i) => {
            const colors = TOPIC_COLORS[row.topic] || TOPIC_COLORS['General'];
            const icon = TOPIC_ICONS[row.topic] || '📚';
            const progressPct =
              row.total > 0 ? Math.round((row.attempted / row.total) * 100) : 0;
            const accColor =
              row.accuracy >= 70
                ? 'text-emerald-400'
                : row.accuracy >= 40
                  ? 'text-amber-400'
                  : row.accuracy >= 0
                    ? 'text-red-400'
                    : 'text-gray-600';

            return (
              <motion.div
                key={row.topic}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.04 }}
                className="flex items-center gap-4"
              >
                {/* icon */}
                <div
                  className={`w-10 h-10 rounded-xl ${colors.bg} flex items-center justify-center text-xl flex-shrink-0`}
                >
                  {icon}
                </div>

                {/* info + bar */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="text-sm font-medium text-white truncate pr-2">
                      {row.topic}
                    </p>
                    <span className={`text-xs font-semibold ${accColor} flex-shrink-0`}>
                      {row.accuracy >= 0 ? `${row.accuracy}%` : '—'}
                    </span>
                  </div>

                  <ProgressBar
                    value={row.attempted}
                    max={row.total}
                    color={
                      row.accuracy >= 70
                        ? 'emerald'
                        : row.accuracy >= 40
                          ? 'amber'
                          : row.accuracy >= 0
                            ? 'red'
                            : 'cyan'
                    }
                  />

                  <div className="flex items-center gap-3 mt-1 text-[11px] text-gray-500">
                    <span>
                      {row.attempted}/{row.total} attempted
                    </span>
                    {row.attempted > 0 && (
                      <>
                        <span>·</span>
                        <span className="text-emerald-500">{row.correct}✓</span>
                        <span className="text-red-500">{row.wrong}✗</span>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* ── Session History ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card p-5 sm:p-6 mb-8"
      >
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-5">
          Recent Sessions
        </h2>

        {recentSessions.length === 0 ? (
          <div className="text-center py-10">
            <Clock className="w-10 h-10 text-gray-700 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No sessions yet. Start practicing!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {recentSessions.map((s, i) => {
              const acc = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
              const date = new Date(s.date);
              const dateStr = date.toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              });
              const timeStr = date.toLocaleTimeString('en-IN', {
                hour: '2-digit',
                minute: '2-digit',
              });
              const modeLabel = s.mode === 'mock' ? 'Mock Test' : 'Practice';
              const accColor =
                acc >= 70
                  ? 'text-emerald-400 bg-emerald-500/10'
                  : acc >= 40
                    ? 'text-amber-400 bg-amber-500/10'
                    : 'text-red-400 bg-red-500/10';

              return (
                <motion.div
                  key={`${s.date}-${i}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.45 + i * 0.04 }}
                  className="flex items-center justify-between p-3 rounded-xl bg-gray-800/40 border border-gray-700/20 hover:border-gray-600/40 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${accColor}`}>
                      <span className="text-sm font-bold">{acc}%</span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white truncate">
                        {s.topic || 'All Topics'}{' '}
                        <span className="text-gray-500">·</span>{' '}
                        <span className="text-gray-400">{modeLabel}</span>
                      </p>
                      <p className="text-[11px] text-gray-600">
                        {dateStr} at {timeStr}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-xs flex-shrink-0 ml-3">
                    <span className="text-emerald-400">{s.correct}✓</span>
                    <span className="text-red-400">{s.wrong}✗</span>
                    <span className="text-gray-500">/ {s.total}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </motion.div>

      {/* ── Reset Progress ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55 }}
        className="flex justify-center"
      >
        <button
          onClick={() => setShowReset(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-500/5 border border-red-500/20 text-red-400/70 hover:bg-red-500/10 hover:text-red-400 transition-all text-sm font-medium"
        >
          <Trash2 className="w-4 h-4" />
          Reset All Progress
        </button>
      </motion.div>
    </div>
  );
}
