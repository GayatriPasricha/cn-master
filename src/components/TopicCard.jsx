import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { TOPIC_COLORS, TOPIC_ICONS, TOPIC_DESCRIPTIONS, getQuestionsByTopic } from '@/data/questions';
import { useApp } from '@/context/AppContext';

export default function TopicCard({ topic, index = 0 }) {
  const { state } = useApp();
  const colors = TOPIC_COLORS[topic] || TOPIC_COLORS['General'];
  const icon = TOPIC_ICONS[topic] || '📚';
  const description = TOPIC_DESCRIPTIONS[topic] || '';
  const topicQuestions = getQuestionsByTopic(topic);
  const totalCount = topicQuestions.length;

  const stats = state.topicStats[topic] || { attempted: 0, correct: 0, wrong: 0 };
  const accuracy = stats.attempted > 0 ? Math.round((stats.correct / stats.attempted) * 100) : 0;
  const progress = totalCount > 0 ? Math.round((stats.attempted / totalCount) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <Link
        to={`/practice/${encodeURIComponent(topic)}`}
        className="block group"
      >
        <div className={`glass-card p-5 hover:border-gray-600/50 transition-all duration-300 group-hover:scale-[1.02] group-hover:shadow-lg`}>
          <div className="flex items-start gap-4">
            <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center text-2xl flex-shrink-0`}>
              {icon}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-white group-hover:text-cyan-400 transition-colors truncate">
                {topic}
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">{description}</p>
              <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
                <span>{totalCount} questions</span>
                {stats.attempted > 0 && (
                  <>
                    <span>·</span>
                    <span className={accuracy >= 70 ? 'text-emerald-400' : accuracy >= 40 ? 'text-amber-400' : 'text-red-400'}>
                      {accuracy}% accuracy
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-4">
            <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
              <motion.div
                className={`h-full rounded-full bg-gradient-to-r ${colors.from} ${colors.to}`}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.8, delay: index * 0.05 }}
              />
            </div>
            <p className="text-right text-xs text-gray-600 mt-1">{progress}% complete</p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
