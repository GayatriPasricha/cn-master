import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Play,
  BookOpen,
  Clock,
  AlertTriangle,
  Bookmark,
  BarChart3,
  Zap,
  Layers,
  Wifi,
  Target,
  TrendingUp,
  Hash,
} from 'lucide-react';
import { questions, topics } from '@/data/questions';
import { useApp } from '@/context/AppContext';

/* ── floating particle field ────────────────────────────────────── */
function Particles({ count = 30 }) {
  const dots = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 8 + 10,
        delay: Math.random() * 5,
        opacity: Math.random() * 0.4 + 0.1,
      })),
    [count],
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {dots.map((d) => (
        <motion.div
          key={d.id}
          className="absolute rounded-full bg-cyan-400"
          style={{
            width: d.size,
            height: d.size,
            left: `${d.x}%`,
            top: `${d.y}%`,
            opacity: d.opacity,
          }}
          animate={{
            y: [0, -30, 10, -20, 0],
            x: [0, 15, -10, 5, 0],
            opacity: [d.opacity, d.opacity * 2, d.opacity, d.opacity * 1.5, d.opacity],
          }}
          transition={{
            duration: d.duration,
            delay: d.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

/* ── mode cards data ────────────────────────────────────────────── */
const modeCards = [
  {
    title: 'Start Practice',
    desc: 'All questions shuffled randomly — just dive in!',
    icon: Play,
    to: '/practice',
    gradient: 'from-cyan-500 to-blue-600',
    glow: 'hover:shadow-[0_0_30px_rgba(6,182,212,0.25)]',
    iconBg: 'bg-cyan-500/15',
    iconColor: 'text-cyan-400',
  },
  {
    title: 'Topic Wise',
    desc: 'Pick a topic and practice focused questions.',
    icon: BookOpen,
    to: '/topics',
    gradient: 'from-violet-500 to-purple-600',
    glow: 'hover:shadow-[0_0_30px_rgba(139,92,246,0.25)]',
    iconBg: 'bg-violet-500/15',
    iconColor: 'text-violet-400',
  },
  {
    title: 'Mock Test',
    desc: '20 random questions with a countdown timer.',
    icon: Clock,
    to: '/mock-test',
    gradient: 'from-amber-500 to-orange-500',
    glow: 'hover:shadow-[0_0_30px_rgba(245,158,11,0.25)]',
    iconBg: 'bg-amber-500/15',
    iconColor: 'text-amber-400',
  },
  {
    title: 'Wrong Questions',
    desc: 'Revisit the ones you got wrong and nail them.',
    icon: AlertTriangle,
    to: '/wrong-questions',
    gradient: 'from-rose-500 to-red-600',
    glow: 'hover:shadow-[0_0_30px_rgba(244,63,94,0.25)]',
    iconBg: 'bg-rose-500/15',
    iconColor: 'text-rose-400',
  },
  {
    title: 'Bookmarked',
    desc: 'Your saved questions for quick revision.',
    icon: Bookmark,
    to: '/bookmarked',
    gradient: 'from-emerald-500 to-teal-600',
    glow: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.25)]',
    iconBg: 'bg-emerald-500/15',
    iconColor: 'text-emerald-400',
  },
  {
    title: 'Dashboard',
    desc: 'See your progress, streaks and analytics.',
    icon: BarChart3,
    to: '/dashboard',
    gradient: 'from-blue-500 to-indigo-600',
    glow: 'hover:shadow-[0_0_30px_rgba(59,130,246,0.25)]',
    iconBg: 'bg-blue-500/15',
    iconColor: 'text-blue-400',
  },
  {
    title: 'Rapid Fire',
    desc: 'Lightning-fast rounds — answer before time runs out!',
    icon: Zap,
    to: '/rapid-fire',
    gradient: 'from-yellow-400 to-amber-500',
    glow: 'hover:shadow-[0_0_30px_rgba(250,204,21,0.25)]',
    iconBg: 'bg-yellow-500/15',
    iconColor: 'text-yellow-400',
  },
  {
    title: 'OSI Explorer',
    desc: 'Interactive walk-through of all 7 OSI layers.',
    icon: Layers,
    to: '/osi',
    gradient: 'from-pink-500 to-violet-600',
    glow: 'hover:shadow-[0_0_30px_rgba(236,72,153,0.25)]',
    iconBg: 'bg-pink-500/15',
    iconColor: 'text-pink-400',
  },
];

/* ── animation variants ─────────────────────────────────────────── */
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 260, damping: 22 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' },
  }),
};

/* ── page component ─────────────────────────────────────────────── */
export default function Home() {
  const { state } = useApp();

  const accuracy =
    state.attempted.size > 0
      ? Math.round((state.correct.size / state.attempted.size) * 100)
      : 0;

  const stats = [
    { label: 'Total Questions', value: questions.length, icon: Hash, color: 'text-cyan-400' },
    { label: 'Topics', value: topics.length, icon: BookOpen, color: 'text-violet-400' },
    { label: 'Attempted', value: state.attempted.size, icon: Target, color: 'text-emerald-400' },
    { label: 'Accuracy', value: `${accuracy}%`, icon: TrendingUp, color: 'text-amber-400' },
  ];

  return (
    <div className="relative min-h-screen bg-gray-950 overflow-x-hidden">
      {/* ── hero ──────────────────────────────────────────────────── */}
      <section className="relative flex flex-col items-center justify-center pt-24 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* animated network grid */}
        <div className="absolute inset-0 network-grid animate-grid opacity-40" />

        {/* radial gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.08)_0%,transparent_70%)]" />

        {/* floating particles */}
        <Particles count={35} />

        {/* glowing orbs */}
        <div className="absolute top-20 -left-32 w-72 h-72 rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-10 -right-32 w-72 h-72 rounded-full bg-violet-500/10 blur-[120px] pointer-events-none" />

        {/* wifi icon pulse */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 mb-6"
        >
          <div className="p-4 rounded-2xl glass-card glow-cyan">
            <Wifi className="w-10 h-10 text-cyan-400" />
          </div>
        </motion.div>

        {/* title */}
        <motion.h1
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="relative z-10 text-5xl sm:text-7xl font-extrabold tracking-tight gradient-text mb-4 select-none"
        >
          CN Master
        </motion.h1>

        {/* subtitle */}
        <motion.p
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="relative z-10 text-gray-400 text-lg sm:text-xl text-center max-w-xl leading-relaxed"
        >
          Master Computer Networks,{' '}
          <span className="text-cyan-400 font-medium">One Question</span> at a Time
        </motion.p>

        {/* cta */}
        <motion.div custom={2} variants={fadeUp} initial="hidden" animate="visible" className="relative z-10 mt-8">
          <Link
            to="/practice"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold text-gray-950
                       bg-gradient-to-r from-cyan-400 to-emerald-400
                       shadow-lg shadow-cyan-500/20
                       hover:shadow-cyan-500/40 hover:scale-105
                       active:scale-[0.98] transition-all duration-200"
          >
            <Play className="w-5 h-5" />
            Start Practicing
          </Link>
        </motion.div>
      </section>

      {/* ── stats bar ─────────────────────────────────────────────── */}
      <motion.section
        custom={3}
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 -mt-2 mb-12"
      >
        <div className="glass-card gradient-border p-4 sm:p-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-gray-800/80">
                <s.icon className={`w-5 h-5 ${s.color}`} />
              </div>
              <div>
                <p className="text-xl font-bold text-gray-100">{s.value}</p>
                <p className="text-xs text-gray-500 leading-none">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* ── mode cards ────────────────────────────────────────────── */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pb-24">
        <motion.h2
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-2xl sm:text-3xl font-bold text-gray-100 mb-8 text-center"
        >
          Choose Your <span className="gradient-text">Mode</span>
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5"
        >
          {modeCards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div key={card.title} variants={cardVariants}>
                <Link
                  to={card.to}
                  className={`group relative glass-card gradient-border p-5 sm:p-6 flex items-start gap-4
                              transition-all duration-300 hover:-translate-y-1 ${card.glow}`}
                >
                  {/* gradient stripe at top */}
                  <span
                    className={`absolute top-0 left-6 right-6 h-[2px] rounded-full bg-gradient-to-r ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                  />

                  {/* icon */}
                  <div className={`shrink-0 p-3 rounded-xl ${card.iconBg} transition-colors duration-300`}>
                    <Icon className={`w-6 h-6 ${card.iconColor}`} />
                  </div>

                  {/* text */}
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-gray-100 group-hover:text-white transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-sm text-gray-500 group-hover:text-gray-400 transition-colors mt-0.5 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>

                  {/* arrow */}
                  <span className="ml-auto self-center text-gray-600 group-hover:text-gray-300 group-hover:translate-x-1 transition-all duration-200 text-lg">
                    →
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* ── footer tagline ────────────────────────────────────────── */}
      <footer className="relative z-10 text-center pb-10 text-gray-600 text-xs tracking-wide">
        Built for exam prep &nbsp;·&nbsp; {questions.length} questions across {topics.length} topics
      </footer>
    </div>
  );
}
