import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle2, XCircle, Zap } from 'lucide-react';
import QuestionCard from '@/components/QuestionCard';
import { questions, getQuestionsByTopic } from '@/data/questions';

export default function Practice() {
  const navigate = useNavigate();
  const { topic: topicParam } = useParams();
  const topic = topicParam ? decodeURIComponent(topicParam) : null;

  // Shuffle questions once on mount (or when topic changes)
  const shuffledQuestions = useMemo(() => {
    const source = topic ? getQuestionsByTopic(topic) : questions;
    return [...source].sort(() => Math.random() - 0.5);
  }, [topic]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState({ correct: 0, wrong: 0 });
  const [answeredSet, setAnsweredSet] = useState(new Set());

  // Reset when topic/questions change
  useEffect(() => {
    setCurrentIndex(0);
    setScore({ correct: 0, wrong: 0 });
    setAnsweredSet(new Set());
  }, [topic]);

  // If no questions found for topic, redirect
  useEffect(() => {
    if (shuffledQuestions.length === 0) {
      navigate('/', { replace: true });
    }
  }, [shuffledQuestions, navigate]);

  const totalQuestions = shuffledQuestions.length;
  const currentQuestion = shuffledQuestions[currentIndex];

  const scoreRef = useRef({ correct: 0, wrong: 0 });

  const handleAnswer = useCallback(
    (questionId, isCorrect) => {
      if (answeredSet.has(questionId)) return;
      setAnsweredSet((prev) => new Set(prev).add(questionId));
      setScore((prev) => {
        const next = {
          correct: prev.correct + (isCorrect ? 1 : 0),
          wrong: prev.wrong + (isCorrect ? 0 : 1),
        };
        scoreRef.current = next;
        return next;
      });
    },
    [answeredSet]
  );

  const handleNext = useCallback(() => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      // All questions done — use ref to get the freshest score
      navigate('/results', {
        state: {
          correct: scoreRef.current.correct,
          wrong: scoreRef.current.wrong,
          total: totalQuestions,
          topic: topic || 'All Topics',
          mode: 'practice',
        },
      });
    }
  }, [currentIndex, totalQuestions, navigate, topic]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
    }
  }, [currentIndex]);

  if (!currentQuestion) return null;

  const progressPercent = ((answeredSet.size) / totalQuestions) * 100;

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 relative">
      {/* Subtle background gradient */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-3xl mx-auto">
        {/* Top Bar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center justify-between mb-8"
        >
          {/* Left: Back + Topic */}
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gray-800/60 border border-gray-700/40 text-gray-400 hover:text-white hover:bg-gray-700/60 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline text-sm">Back</span>
            </Link>

            <div className="flex flex-col">
              <h1 className="text-lg sm:text-xl font-bold text-white leading-tight">
                {topic || 'All Topics'}
              </h1>
              <span className="text-xs text-gray-500">
                {totalQuestions} question{totalQuestions !== 1 ? 's' : ''}
              </span>
            </div>
          </div>

          {/* Right: Score Indicator */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3"
          >
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span className="text-sm font-semibold text-emerald-400">{score.correct}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/20">
              <XCircle className="w-4 h-4 text-red-400" />
              <span className="text-sm font-semibold text-red-400">{score.wrong}</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Session progress bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-xs font-medium text-gray-400">Session Progress</span>
            </div>
            <span className="text-xs text-gray-500">
              {answeredSet.size} / {totalQuestions} answered
            </span>
          </div>
          <div className="w-full h-1.5 bg-gray-800/80 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-violet-500 to-emerald-500"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </div>
        </motion.div>

        {/* Question Card */}
        <QuestionCard
          question={currentQuestion}
          currentIndex={currentIndex}
          totalQuestions={totalQuestions}
          onNext={handleNext}
          onPrev={handlePrev}
          onAnswer={handleAnswer}
          showNavigation={true}
        />

        {/* Bottom hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-6"
        >
          <p className="text-xs text-gray-600">
            Use{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-gray-800 text-gray-400 font-mono text-[10px]">
              ←
            </kbd>{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-gray-800 text-gray-400 font-mono text-[10px]">
              →
            </kbd>{' '}
            to navigate ·{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-gray-800 text-gray-400 font-mono text-[10px]">
              1-4
            </kbd>{' '}
            to answer
          </p>
        </motion.div>
      </div>
    </div>
  );
}
