import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bookmark, BookmarkCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';

const optionLabels = ['A', 'B', 'C', 'D'];

export default function QuestionCard({
  question,
  currentIndex,
  totalQuestions,
  onNext,
  onPrev,
  onAnswer,
  showNavigation = true,
}) {
  const { state, dispatch } = useApp();
  const [selectedOption, setSelectedOption] = useState(null);
  const [revealed, setRevealed] = useState(false);

  const isBookmarked = state.bookmarked.has(question.id);

  useEffect(() => {
    setSelectedOption(null);
    setRevealed(false);
  }, [question.id]);

  const handleSelect = useCallback((index) => {
    if (revealed) return;
    setSelectedOption(index);
    setRevealed(true);
    const isCorrect = index === question.answer;
    onAnswer?.(question.id, isCorrect, question.topic);
    dispatch({
      type: 'ANSWER_QUESTION',
      payload: { questionId: question.id, isCorrect, topic: question.topic },
    });
  }, [revealed, question, onAnswer, dispatch]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key >= '1' && e.key <= '4') {
        handleSelect(parseInt(e.key) - 1);
      } else if (e.key === 'Enter' || e.key === 'ArrowRight') {
        if (revealed && onNext) onNext();
      } else if (e.key === 'ArrowLeft') {
        if (onPrev) onPrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSelect, revealed, onNext, onPrev]);

  const getOptionClass = (index) => {
    if (!revealed) {
      return 'bg-gray-800/60 border-gray-700/40 hover:border-cyan-500/50 hover:bg-gray-800/80 cursor-pointer';
    }
    if (index === question.answer) {
      return 'bg-emerald-500/15 border-emerald-500/60 text-emerald-300';
    }
    if (index === selectedOption && index !== question.answer) {
      return 'bg-red-500/15 border-red-500/60 text-red-300';
    }
    return 'bg-gray-800/30 border-gray-700/20 opacity-50';
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={question.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-3xl mx-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-400">
              Question {currentIndex + 1}
              <span className="text-gray-600"> / {totalQuestions}</span>
            </span>
            <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              {question.topic}
            </span>
          </div>
          <button
            onClick={() => dispatch({ type: 'TOGGLE_BOOKMARK', payload: question.id })}
            className="p-2 rounded-lg hover:bg-gray-800 transition-colors"
            title={isBookmarked ? 'Remove bookmark' : 'Bookmark this question'}
          >
            {isBookmarked ? (
              <BookmarkCheck className="w-5 h-5 text-cyan-400" />
            ) : (
              <Bookmark className="w-5 h-5 text-gray-500 hover:text-gray-300" />
            )}
          </button>
        </div>

        {/* Progress bar */}
        <div className="w-full h-1 bg-gray-800 rounded-full mb-8 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-500 to-violet-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>

        {/* Question text */}
        <div className="glass-card p-6 mb-6">
          <p className="text-lg md:text-xl font-medium leading-relaxed text-gray-100">
            {question.question}
          </p>
        </div>

        {/* Options */}
        <div className="space-y-3 mb-8">
          {question.options.map((option, index) => (
            <motion.button
              key={index}
              whileHover={!revealed ? { scale: 1.01 } : {}}
              whileTap={!revealed ? { scale: 0.99 } : {}}
              onClick={() => handleSelect(index)}
              disabled={revealed}
              className={`option-btn w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center gap-4 ${getOptionClass(index)}`}
            >
              <span className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                revealed && index === question.answer
                  ? 'bg-emerald-500/20 text-emerald-400'
                  : revealed && index === selectedOption
                  ? 'bg-red-500/20 text-red-400'
                  : 'bg-gray-700/50 text-gray-400'
              }`}>
                {optionLabels[index]}
              </span>
              <span className="text-base">{option}</span>
              {revealed && index === question.answer && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="ml-auto text-emerald-400 text-lg"
                >
                  ✓
                </motion.span>
              )}
              {revealed && index === selectedOption && index !== question.answer && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="ml-auto text-red-400 text-lg"
                >
                  ✗
                </motion.span>
              )}
            </motion.button>
          ))}
        </div>

        {/* Keyboard hint */}
        <div className="text-center text-xs text-gray-600 mb-4">
          Press <kbd className="px-1.5 py-0.5 rounded bg-gray-800 text-gray-400 font-mono">1-4</kbd> to select · <kbd className="px-1.5 py-0.5 rounded bg-gray-800 text-gray-400 font-mono">Enter</kbd> for next
        </div>

        {/* Navigation */}
        {showNavigation && (
          <div className="flex items-center justify-between">
            <button
              onClick={onPrev}
              disabled={currentIndex === 0}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-800/60 border border-gray-700/40 text-gray-300 hover:bg-gray-700/60 hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>
            <button
              onClick={onNext}
              disabled={!revealed}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-violet-600 text-white font-medium hover:from-cyan-500 hover:to-violet-500 transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-lg shadow-cyan-500/10"
            >
              {currentIndex === totalQuestions - 1 ? 'Finish' : 'Next'}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
