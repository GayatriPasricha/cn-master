import questionsData from './questions.json';

export const questions = questionsData;

export const topics = [...new Set(questions.map(q => q.topic))].sort();

export const TOPIC_ICONS = {
  'Introduction to Computer Networks': '🌐',
  'Reference Models': '📋',
  'Physical Layer': '🔌',
  'Data Link Layer': '🔗',
  'Network Layer': '🛰️',
  'Routing Protocols': '🗺️',
  'Transport Layer': '🚚',
  'Application Layer': '💻',
  'Network Security': '🔒',
  'General': '📚',
};

export const TOPIC_COLORS = {
  'Introduction to Computer Networks': { from: 'from-cyan-500', to: 'to-blue-600', bg: 'bg-cyan-500/10', text: 'text-cyan-400', border: 'border-cyan-500/30' },
  'Reference Models': { from: 'from-violet-500', to: 'to-purple-600', bg: 'bg-violet-500/10', text: 'text-violet-400', border: 'border-violet-500/30' },
  'Physical Layer': { from: 'from-amber-500', to: 'to-orange-600', bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/30' },
  'Data Link Layer': { from: 'from-emerald-500', to: 'to-green-600', bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30' },
  'Network Layer': { from: 'from-blue-500', to: 'to-indigo-600', bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/30' },
  'Routing Protocols': { from: 'from-rose-500', to: 'to-pink-600', bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/30' },
  'Transport Layer': { from: 'from-teal-500', to: 'to-cyan-600', bg: 'bg-teal-500/10', text: 'text-teal-400', border: 'border-teal-500/30' },
  'Application Layer': { from: 'from-indigo-500', to: 'to-blue-600', bg: 'bg-indigo-500/10', text: 'text-indigo-400', border: 'border-indigo-500/30' },
  'Network Security': { from: 'from-red-500', to: 'to-rose-600', bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/30' },
  'General': { from: 'from-gray-500', to: 'to-slate-600', bg: 'bg-gray-500/10', text: 'text-gray-400', border: 'border-gray-500/30' },
};

export const TOPIC_DESCRIPTIONS = {
  'Introduction to Computer Networks': 'Network types, topologies, basic concepts',
  'Reference Models': 'OSI & TCP/IP models, protocols, layers',
  'Physical Layer': 'Transmission media, signals, encoding',
  'Data Link Layer': 'MAC, Ethernet, error detection, flow control',
  'Network Layer': 'IP addressing, subnetting, ARP, ICMP',
  'Routing Protocols': 'RIP, OSPF, BGP, routing algorithms',
  'Transport Layer': 'TCP, UDP, congestion control, ports',
  'Application Layer': 'DNS, HTTP, SMTP, FTP, web protocols',
  'Network Security': 'Cryptography, firewalls, VPN, digital signatures',
  'General': 'Miscellaneous computer networking questions',
};

export function getQuestionsByTopic(topic) {
  return questions.filter(q => q.topic === topic);
}

export function getRandomQuestions(count, fromQuestions = questions) {
  const shuffled = [...fromQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

export function searchQuestions(query) {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return questions.filter(
    item =>
      item.question.toLowerCase().includes(q) ||
      item.options.some(o => o.toLowerCase().includes(q)) ||
      item.topic.toLowerCase().includes(q)
  );
}
