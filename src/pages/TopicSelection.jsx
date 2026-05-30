import { motion } from 'framer-motion';
import TopicCard from '@/components/TopicCard';
import { topics } from '@/data/questions';

export default function TopicSelection() {
  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Topic Wise Practice
          </h1>
          <p className="text-gray-400 max-w-md mx-auto">
            Choose a topic to focus your practice. Master each area of Computer Networks.
          </p>
        </motion.div>

        {/* Topic grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {topics.map((topic, index) => (
            <TopicCard key={topic} topic={topic} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
