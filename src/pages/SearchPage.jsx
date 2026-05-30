import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search as SearchIcon, X } from 'lucide-react';
import { searchQuestions, TOPIC_COLORS } from '@/data/questions';
import { Link } from 'react-router-dom';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const results = useMemo(() => {
    if (query.trim().length < 2) return [];
    return searchQuestions(query);
  }, [query]);

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-white mb-6 text-center">
            Search Questions
          </h1>

          {/* Search input */}
          <div className="relative mb-8">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search by keyword, topic, or option..."
              className="w-full pl-12 pr-12 py-4 rounded-2xl bg-gray-900/80 border border-gray-700/40 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 transition-all text-lg"
              autoFocus
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-gray-800 transition-colors"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>
            )}
          </div>

          {/* Results count */}
          {query.trim().length >= 2 && (
            <p className="text-sm text-gray-400 mb-4">
              {results.length} result{results.length !== 1 ? 's' : ''} found
            </p>
          )}

          {/* Results */}
          <AnimatePresence>
            <div className="space-y-3">
              {results.slice(0, 50).map((q, index) => {
                const colors = TOPIC_COLORS[q.topic] || TOPIC_COLORS['General'];
                return (
                  <motion.div
                    key={q.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.02 }}
                    className="glass-card p-4 hover:border-gray-600/50 transition-all"
                  >
                    <p className="text-gray-200 mb-2">{q.question}</p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${colors.bg} ${colors.text} border ${colors.border}`}>
                        {q.topic}
                      </span>
                      <span className="text-xs text-gray-500">
                        Q#{q.id} · Answer: {['A', 'B', 'C', 'D'][q.answer]}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </AnimatePresence>

          {/* Empty state */}
          {query.trim().length >= 2 && results.length === 0 && (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">🔍</div>
              <p className="text-gray-400">No questions found matching "{query}"</p>
            </div>
          )}

          {query.trim().length < 2 && (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">💡</div>
              <p className="text-gray-400">Type at least 2 characters to search</p>
              <div className="flex flex-wrap gap-2 justify-center mt-4">
                {['TCP', 'routing', 'OSI', 'subnet', 'firewall', 'DNS'].map(term => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-3 py-1.5 rounded-lg bg-gray-800/60 border border-gray-700/40 text-sm text-gray-400 hover:text-white hover:border-cyan-500/30 transition-all"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
