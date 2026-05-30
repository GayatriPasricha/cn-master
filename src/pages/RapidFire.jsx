import { useState, useMemo, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, ArrowLeft } from 'lucide-react';
import { getRandomQuestions } from '@/data/questions';
import { useApp } from '@/context/AppContext';

const optionLabels = ['A', 'B', 'C', 'D'];
const TIME_PER_Q = 5;

export default function RapidFire() {
  const navigate = useNavigate();
  const { dispatch } = useApp();

  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState({ correct: 0, wrong: 0 });
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [showFeedback, setShowFeedback] = useState(null); // 'correct' | 'wrong' | null
  const [timeLeft, setTimeLeft] = useState(TIME_PER_Q);
  // Store latest answer result so useEffect can dispatch without stale closure
  const pendingDispatch = useRef(null);

  const rapidQuestions = useMemo(() => getRandomQuestions(50), []);
  const currentQ = rapidQuestions[currentIndex];

  // Dispatch to global context whenever pendingDispatch is set
  useEffect(() => {
    if (pendingDispatch.current) {
      dispatch({ type: 'ANSWER_QUESTION', payload: pendingDispatch.current });
      pendingDispatch.current = null;
    }
  }, [currentIndex, showFeedback, dispatch]);

  // Timer: runs when started and not showing feedback
  useEffect(() => {
    if (!started || showFeedback !== null) return;
    setTimeLeft(TIME_PER_Q);
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          // Time's up — mark as wrong via a ref flag (no setState here)
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [started, currentIndex, showFeedback]);

  // When timer hits 0, auto-advance as wrong
  useEffect(() => {
    if (!started || showFeedback !== null || timeLeft !== 0) return;
    processAnswer(-1); // -1 means time out (wrong)
  }, [timeLeft, started, showFeedback]); // eslint-disable-line

  function processAnswer(selectedIndex) {
    const isCorrect = selectedIndex === currentQ.answer;

    // Queue dispatch — will fire in above useEffect
    pendingDispatch.current = {
      questionId: currentQ.id,
      isCorrect,
      topic: currentQ.topic,
    };

    setScore(s => ({
      correct: s.correct + (isCorrect ? 1 : 0),
      wrong: s.wrong + (isCorrect ? 0 : 1),
    }));

    if (isCorrect) {
      setStreak(s => {
        const next = s + 1;
        setBestStreak(b => Math.max(b, next));
        return next;
      });
      setShowFeedback('correct');
    } else {
      setStreak(0);
      setShowFeedback('wrong');
    }

    setTimeout(() => {
      setShowFeedback(null);
      setScore(latestScore => {
        const finalCorrect = latestScore.correct;
        const finalWrong = latestScore.wrong;
        if (currentIndex >= rapidQuestions.length - 1) {
          navigate('/results', {
            state: {
              correct: finalCorrect,
              wrong: finalWrong,
              total: rapidQuestions.length,
              mode: 'rapid',
            },
          });
        }
        return latestScore;
      });
      if (currentIndex < rapidQuestions.length - 1) {
        setCurrentIndex(i => i + 1);
      }
    }, 700);
  }

  // Keyboard shortcuts
  useEffect(() => {
    if (!started) return;
    const handler = (e) => {
      if (showFeedback !== null) return;
      if (e.key >= '1' && e.key <= '4') processAnswer(parseInt(e.key) - 1);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [started, showFeedback, currentQ]); // eslint-disable-line

  /* ── Start screen ── */
  if (!started) {
    return (
      <div className="min-h-screen pt-24 pb-12 px-4 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-10 text-center max-w-md w-full"
        >
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-amber-500/20">
            <Zap className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">⚡ Rapid Fire</h1>
          <p className="text-gray-400 mb-1">50 Questions · 5 Seconds Each</p>
          <p className="text-sm text-gray-500 mb-6">Answer as fast as you can! Wrong answers break your streak.</p>
          <ul className="text-left text-sm text-gray-400 space-y-2 mb-8">
            {[
              ['bg-cyan-400',    '5 seconds per question — answer or it counts as wrong'],
              ['bg-emerald-400', 'Build answer streaks for bragging rights'],
              ['bg-amber-400',   'Press 1-4 for lightning-fast answers'],
            ].map(([dot, text]) => (
              <li key={text} className="flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full ${dot} flex-shrink-0`} />
                {text}
              </li>
            ))}
          </ul>
          <button
            onClick={() => setStarted(true)}
            className="w-full px-6 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-lg hover:from-amber-400 hover:to-orange-500 transition-all shadow-lg shadow-amber-500/20"
          >
            Start Rapid Fire! ⚡
          </button>
        </motion.div>
      </div>
    );
  }

  /* ── Active game ── */
  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-3xl mx-auto">

        {/* Top bar */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Exit
          </button>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400">{currentIndex + 1}/{rapidQuestions.length}</span>
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              <span className="text-amber-400 font-bold">{streak}</span>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-emerald-400 font-medium">✓ {score.correct}</span>
            <span className="text-red-400 font-medium">✗ {score.wrong}</span>
          </div>
        </div>

        {/* Timer bar */}
        <div className="w-full h-1.5 bg-gray-800 rounded-full mb-6 overflow-hidden">
          <motion.div
            className={`h-full rounded-full transition-colors ${
              timeLeft <= 2 ? 'bg-red-500' : timeLeft <= 3 ? 'bg-amber-500' : 'bg-cyan-500'
            }`}
            animate={{ width: `${(timeLeft / TIME_PER_Q) * 100}%` }}
            transition={{ duration: 0.25 }}
          />
        </div>

        {/* Streak banner */}
        <AnimatePresence>
          {streak >= 3 && (
            <motion.div
              key="streak"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center mb-3"
            >
              <span className="text-amber-400 font-bold text-lg">🔥 {streak} Streak!</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Full-screen feedback flash */}
        <AnimatePresence>
          {showFeedback && (
            <motion.div
              key="feedback"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
            >
              <span className={`text-9xl font-bold ${showFeedback === 'correct' ? 'text-emerald-400' : 'text-red-400'}`}>
                {showFeedback === 'correct' ? '✓' : '✗'}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.2 }}
            className="glass-card p-6 mb-5"
          >
            <p className="text-lg font-medium text-gray-100 leading-relaxed">{currentQ.question}</p>
          </motion.div>
        </AnimatePresence>

        {/* Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {currentQ.options.map((option, index) => (
            <motion.button
              key={index}
              whileHover={!showFeedback ? { scale: 1.02 } : {}}
              whileTap={!showFeedback ? { scale: 0.98 } : {}}
              onClick={() => { if (!showFeedback) processAnswer(index); }}
              disabled={!!showFeedback}
              className="text-left p-4 rounded-xl bg-gray-800/60 border border-gray-700/40 hover:border-cyan-500/50 hover:bg-gray-800/80 transition-all flex items-center gap-3 disabled:opacity-40"
            >
              <span className="w-8 h-8 rounded-lg bg-gray-700/50 flex items-center justify-center text-sm font-bold text-gray-400 flex-shrink-0">
                {optionLabels[index]}
              </span>
              <span className="text-sm text-gray-200">{option}</span>
            </motion.button>
          ))}
        </div>

        {/* Keyboard hint */}
        <p className="text-center text-xs text-gray-600 mt-5">
          Press <kbd className="px-1.5 py-0.5 rounded bg-gray-800 text-gray-400 font-mono">1-4</kbd> to answer instantly
        </p>
      </div>
    </div>
  );
}
