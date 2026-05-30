import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bookmark, ArrowLeft } from 'lucide-react';
import { questions } from '@/data/questions';
import { useApp } from '@/context/AppContext';
import QuestionCard from '@/components/QuestionCard';

export default function BookmarkedPage() {
  const { state } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mode, setMode] = useState('list');

  const bookmarkedQuestions = useMemo(() => {
    return questions.filter(q => state.bookmarked.has(q.id));
  }, [state.bookmarked]);

  if (bookmarkedQuestions.length === 0) {
    return (
      <div className="min-h-screen pt-24 pb-12 px-4 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-10 text-center max-w-md"
        >
          <div className="text-6xl mb-4">🔖</div>
          <h2 className="text-2xl font-bold text-white mb-2">No Bookmarks Yet</h2>
          <p className="text-gray-400 mb-6">
            Bookmark questions during practice to review them later.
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
          <button
            onClick={() => setMode('list')}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to List
          </button>
          <QuestionCard
            question={bookmarkedQuestions[currentIndex]}
            currentIndex={currentIndex}
            totalQuestions={bookmarkedQuestions.length}
            onNext={() => setCurrentIndex(i => Math.min(i + 1, bookmarkedQuestions.length - 1))}
            onPrev={() => setCurrentIndex(i => Math.max(i - 1, 0))}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                <Bookmark className="w-8 h-8 text-cyan-400" />
                Bookmarked Questions
              </h1>
              <p className="text-gray-400 mt-1">{bookmarkedQuestions.length} bookmarked</p>
            </div>
            <button
              onClick={() => { setCurrentIndex(0); setMode('practice'); }}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-violet-600 text-white font-medium text-sm hover:from-cyan-500 hover:to-violet-500 transition-all"
            >
              Practice All
            </button>
          </div>

          <div className="space-y-3">
            {bookmarkedQuestions.map((q, index) => (
              <motion.div
                key={q.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.03 }}
                className="glass-card p-4 hover:border-gray-600/50 transition-all cursor-pointer"
                onClick={() => {
                  setCurrentIndex(index);
                  setMode('practice');
                }}
              >
                <p className="text-sm text-gray-300 line-clamp-2">{q.question}</p>
                <span className="text-xs mt-2 inline-block px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {q.topic}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
