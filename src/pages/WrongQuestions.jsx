import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, RefreshCw, ArrowLeft, ChevronRight } from 'lucide-react';
import { questions } from '@/data/questions';
import { useApp } from '@/context/AppContext';
import QuestionCard from '@/components/QuestionCard';

export default function WrongQuestions() {
  const { state, dispatch } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mode, setMode] = useState('list'); // 'list' or 'practice'
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionWrong, setSessionWrong] = useState(0);

  const wrongQuestions = useMemo(() => {
    return questions.filter(q => state.wrong.has(q.id));
  }, [state.wrong]);

  const shuffledWrong = useMemo(() => {
    return [...wrongQuestions].sort(() => Math.random() - 0.5);
  }, [wrongQuestions]);

  const handleAnswer = (id, isCorrect) => {
    if (isCorrect) setSessionCorrect(s => s + 1);
    else setSessionWrong(s => s + 1);
  };

  if (wrongQuestions.length === 0) {
    return (
      <div className="min-h-screen pt-24 pb-12 px-4 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-10 text-center max-w-md"
        >
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold text-white mb-2">No Wrong Answers!</h2>
          <p className="text-gray-400 mb-6">
            You haven't gotten any questions wrong yet. Keep up the great work!
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-violet-600 text-white font-medium hover:from-cyan-500 hover:to-violet-500 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </motion.div>
      </div>
    );
  }

  if (mode === 'practice') {
    return (
      <div className="min-h-screen pt-24 pb-12 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={() => setMode('list')}
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to List
            </button>
            <div className="flex items-center gap-4 text-sm">
              <span className="text-emerald-400">✓ {sessionCorrect}</span>
              <span className="text-red-400">✗ {sessionWrong}</span>
            </div>
          </div>

          {currentIndex < shuffledWrong.length ? (
            <QuestionCard
              question={shuffledWrong[currentIndex]}
              currentIndex={currentIndex}
              totalQuestions={shuffledWrong.length}
              onNext={() => setCurrentIndex(i => Math.min(i + 1, shuffledWrong.length - 1))}
              onPrev={() => setCurrentIndex(i => Math.max(i - 1, 0))}
              onAnswer={handleAnswer}
            />
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                <AlertTriangle className="w-8 h-8 text-amber-400" />
                Wrong Questions
              </h1>
              <p className="text-gray-400 mt-1">
                {wrongQuestions.length} questions to review
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setCurrentIndex(0);
                  setSessionCorrect(0);
                  setSessionWrong(0);
                  setMode('practice');
                }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-violet-600 text-white font-medium hover:from-cyan-500 hover:to-violet-500 transition-all text-sm"
              >
                <RefreshCw className="w-4 h-4" />
                Re-practice All
              </button>
            </div>
          </div>
        </motion.div>

        {/* Question list */}
        <div className="space-y-3">
          {wrongQuestions.map((q, index) => (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.03 }}
              className="glass-card p-4 hover:border-gray-600/50 transition-all group cursor-pointer"
              onClick={() => {
                const idx = shuffledWrong.findIndex(sq => sq.id === q.id);
                setCurrentIndex(idx >= 0 ? idx : 0);
                setMode('practice');
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-300 line-clamp-2">{q.question}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      {q.topic}
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-gray-400 transition-colors flex-shrink-0 mt-1" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Clear button */}
        <div className="mt-8 text-center">
          <button
            onClick={() => {
              if (confirm('Clear all wrong questions? This cannot be undone.')) {
                dispatch({ type: 'CLEAR_WRONG' });
              }
            }}
            className="text-sm text-gray-500 hover:text-red-400 transition-colors"
          >
            Clear all wrong questions
          </button>
        </div>
      </div>
    </div>
  );
}
