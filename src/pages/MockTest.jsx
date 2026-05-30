import { useState, useMemo, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Clock,
  BookOpen,
  ListChecks,
  AlertTriangle,
  Zap,
  Shield,
  ChevronRight,
  LogOut,
  X,
} from 'lucide-react';
import Timer from '@/components/Timer';
import QuestionCard from '@/components/QuestionCard';
import { questions, getRandomQuestions } from '@/data/questions';

const TOTAL_QUESTIONS = 20;
const TIMER_SECONDS = 600; // 10 minutes

const rules = [
  { icon: ListChecks, text: '20 randomly selected questions from all topics' },
  { icon: Clock, text: '10-minute time limit — auto-submits when time runs out' },
  { icon: Zap, text: 'Each question must be answered before moving on' },
  { icon: Shield, text: 'Results are saved and shown at the end' },
];

export default function MockTest() {
  const navigate = useNavigate();

  // Phase: 'start' | 'active' | 'finished'
  const [phase, setPhase] = useState('start');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [showExitDialog, setShowExitDialog] = useState(false);

  const startTimeRef = useRef(null);
  const finishedRef = useRef(false);

  // Pick 20 random questions once and memoize
  const mockQuestions = useMemo(() => getRandomQuestions(TOTAL_QUESTIONS, questions), []);

  // ---- Finish handler ----
  const finishTest = useCallback(
    (finalCorrect, finalWrong) => {
      if (finishedRef.current) return;
      finishedRef.current = true;

      const timeSpent = startTimeRef.current
        ? Math.round((Date.now() - startTimeRef.current) / 1000)
        : 0;

      navigate('/results', {
        state: {
          correct: finalCorrect,
          wrong: finalWrong,
          total: TOTAL_QUESTIONS,
          mode: 'mock',
          timeSpent,
        },
      });
    },
    [navigate],
  );

  // ---- Timer expired ----
  const handleTimeUp = useCallback(() => {
    finishTest(correctCount, wrongCount);
  }, [finishTest, correctCount, wrongCount]);

  // ---- Answer callback from QuestionCard ----
  const handleAnswer = useCallback(
    (_id, isCorrect) => {
      const newCorrect = correctCount + (isCorrect ? 1 : 0);
      const newWrong = wrongCount + (isCorrect ? 0 : 1);
      setCorrectCount(newCorrect);
      setWrongCount(newWrong);

      // If this was the last question, finish immediately
      if (currentIndex === TOTAL_QUESTIONS - 1) {
        // Small delay so the user can see the answer feedback
        setTimeout(() => finishTest(newCorrect, newWrong), 600);
      }
    },
    [correctCount, wrongCount, currentIndex, finishTest],
  );

  // ---- Navigation ----
  const goNext = useCallback(() => {
    if (currentIndex < TOTAL_QUESTIONS - 1) {
      setCurrentIndex((i) => i + 1);
    }
  }, [currentIndex]);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
    }
  }, [currentIndex]);

  // ---- Start the test ----
  const handleStart = () => {
    startTimeRef.current = Date.now();
    setPhase('active');
  };

  // ---- Exit confirmation ----
  const confirmExit = () => {
    finishTest(correctCount, wrongCount);
  };

  // ===========================
  // START SCREEN
  // ===========================
  if (phase === 'start') {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4 py-12">
        {/* Ambient glow */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 w-full max-w-lg"
        >
          {/* Back link */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back</span>
          </button>

          {/* Card */}
          <div className="rounded-2xl border border-gray-700/50 bg-gray-900/70 backdrop-blur-xl p-8 shadow-2xl shadow-black/30">
            {/* Icon */}
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
            </div>

            <h1 className="text-3xl font-bold text-center text-white mb-2">Mock Test</h1>
            <p className="text-center text-gray-400 mb-8">
              20 Questions · 10 Minutes · All Topics
            </p>

            {/* Rules */}
            <div className="space-y-3 mb-8">
              {rules.map(({ icon: Icon, text }, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.08 }}
                  className="flex items-start gap-3 p-3 rounded-xl bg-gray-800/40 border border-gray-700/30"
                >
                  <Icon className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-300">{text}</span>
                </motion.div>
              ))}
            </div>

            {/* Start button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleStart}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-600 to-violet-600 text-white font-semibold text-lg shadow-lg shadow-cyan-500/20 hover:from-cyan-500 hover:to-violet-500 transition-all flex items-center justify-center gap-2"
            >
              Start Test
              <ChevronRight className="w-5 h-5" />
            </motion.button>

            <p className="text-xs text-gray-600 text-center mt-4">
              Timer begins as soon as you press Start
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  // ===========================
  // ACTIVE TEST SCREEN
  // ===========================
  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      {/* Exit confirmation dialog */}
      <AnimatePresence>
        {showExitDialog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-sm rounded-2xl border border-gray-700/50 bg-gray-900 p-6 shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-amber-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">End Test Early?</h3>
              </div>
              <p className="text-sm text-gray-400 mb-6">
                You've answered{' '}
                <span className="text-white font-medium">{correctCount + wrongCount}</span> of{' '}
                <span className="text-white font-medium">{TOTAL_QUESTIONS}</span> questions.
                Unanswered questions will count as skipped.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowExitDialog(false)}
                  className="flex-1 py-2.5 rounded-xl bg-gray-800 border border-gray-700/50 text-gray-300 hover:bg-gray-700 transition-colors text-sm font-medium"
                >
                  Continue Test
                </button>
                <button
                  onClick={confirmExit}
                  className="flex-1 py-2.5 rounded-xl bg-red-600/80 hover:bg-red-600 text-white transition-colors text-sm font-medium"
                >
                  End Test
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---- Top bar ---- */}
      <div className="sticky top-0 z-40 border-b border-gray-800/60 bg-gray-950/80 backdrop-blur-xl">
        <div className="max-w-4xl mx-auto flex items-center justify-between px-4 py-3">
          {/* Back / exit */}
          <button
            onClick={() => setShowExitDialog(true)}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline text-sm">Exit</span>
          </button>

          {/* Question count */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-300">
              <span className="text-white font-bold">{currentIndex + 1}</span>
              <span className="text-gray-500"> / {TOTAL_QUESTIONS}</span>
            </span>
          </div>

          {/* Timer */}
          <Timer initialSeconds={TIMER_SECONDS} onTimeUp={handleTimeUp} />
        </div>
      </div>

      {/* ---- Question area ---- */}
      <div className="flex-1 flex items-start justify-center px-4 py-8">
        <QuestionCard
          question={mockQuestions[currentIndex]}
          currentIndex={currentIndex}
          totalQuestions={TOTAL_QUESTIONS}
          onNext={goNext}
          onPrev={goPrev}
          onAnswer={handleAnswer}
          showNavigation={true}
        />
      </div>

      {/* ---- Bottom exit button ---- */}
      <div className="border-t border-gray-800/60 bg-gray-950/80 backdrop-blur-xl">
        <div className="max-w-4xl mx-auto flex items-center justify-between px-4 py-3">
          <div className="text-xs text-gray-500">
            <span className="text-emerald-400 font-medium">{correctCount}</span> correct ·{' '}
            <span className="text-red-400 font-medium">{wrongCount}</span> wrong ·{' '}
            <span className="text-gray-400 font-medium">
              {TOTAL_QUESTIONS - correctCount - wrongCount}
            </span>{' '}
            remaining
          </div>
          <button
            onClick={() => setShowExitDialog(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-800/60 border border-gray-700/40 text-gray-400 hover:text-red-400 hover:border-red-500/30 transition-all text-sm"
          >
            <LogOut className="w-4 h-4" />
            End Test
          </button>
        </div>
      </div>
    </div>
  );
}
