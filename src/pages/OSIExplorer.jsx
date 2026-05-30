import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ChevronDown, ChevronUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const osiLayers = [
  {
    number: 7,
    name: 'Application',
    color: 'from-violet-500 to-purple-600',
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/30',
    text: 'text-violet-400',
    icon: '💻',
    pdu: 'Data',
    protocols: ['HTTP', 'HTTPS', 'FTP', 'SMTP', 'DNS', 'SNMP', 'SSH', 'Telnet', 'POP3', 'IMAP'],
    devices: ['Gateway', 'Proxy Server'],
    description: 'Provides network services directly to end-user applications. Handles high-level protocols, representation issues, and user authentication.',
    functions: [
      'Network virtual terminal',
      'File transfer and access',
      'Mail services',
      'Directory services',
      'Network management',
    ],
  },
  {
    number: 6,
    name: 'Presentation',
    color: 'from-indigo-500 to-violet-600',
    bg: 'bg-indigo-500/10',
    border: 'border-indigo-500/30',
    text: 'text-indigo-400',
    icon: '🔄',
    pdu: 'Data',
    protocols: ['SSL/TLS', 'JPEG', 'MPEG', 'GIF', 'ASCII', 'EBCDIC'],
    devices: ['Gateway'],
    description: 'Translates data between the application and the network. Handles encryption, compression, and data format conversion.',
    functions: [
      'Data translation & encoding',
      'Encryption & decryption',
      'Data compression',
      'Format conversion (e.g., JPEG, ASCII)',
    ],
  },
  {
    number: 5,
    name: 'Session',
    color: 'from-blue-500 to-indigo-600',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/30',
    text: 'text-blue-400',
    icon: '🤝',
    pdu: 'Data',
    protocols: ['NetBIOS', 'PPTP', 'RPC', 'SCP'],
    devices: ['Gateway'],
    description: 'Establishes, manages, and terminates sessions between applications. Handles synchronization and dialog control.',
    functions: [
      'Session establishment & termination',
      'Synchronization & checkpointing',
      'Dialog control (half/full duplex)',
      'Session recovery',
    ],
  },
  {
    number: 4,
    name: 'Transport',
    color: 'from-cyan-500 to-blue-600',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/30',
    text: 'text-cyan-400',
    icon: '🚚',
    pdu: 'Segment',
    protocols: ['TCP', 'UDP', 'SCTP'],
    devices: ['Firewall', 'Load Balancer'],
    description: 'Provides end-to-end communication services. Ensures reliable data transfer with error recovery and flow control.',
    functions: [
      'Segmentation & reassembly',
      'Connection management (TCP)',
      'Flow control & windowing',
      'Error detection & recovery',
      'Port addressing',
    ],
  },
  {
    number: 3,
    name: 'Network',
    color: 'from-teal-500 to-cyan-600',
    bg: 'bg-teal-500/10',
    border: 'border-teal-500/30',
    text: 'text-teal-400',
    icon: '🛰️',
    pdu: 'Packet',
    protocols: ['IP', 'ICMP', 'IGMP', 'ARP', 'OSPF', 'BGP', 'RIP'],
    devices: ['Router', 'Layer 3 Switch'],
    description: 'Handles logical addressing and routing. Determines the best path for data packets from source to destination.',
    functions: [
      'Logical addressing (IP)',
      'Routing & path determination',
      'Packet forwarding',
      'Fragmentation & reassembly',
      'Congestion control',
    ],
  },
  {
    number: 2,
    name: 'Data Link',
    color: 'from-emerald-500 to-teal-600',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/30',
    text: 'text-emerald-400',
    icon: '🔗',
    pdu: 'Frame',
    protocols: ['Ethernet', 'Wi-Fi (802.11)', 'PPP', 'HDLC', 'ARP'],
    devices: ['Switch', 'Bridge', 'NIC'],
    description: 'Provides node-to-node data transfer and handles error detection at the physical level. Divided into LLC and MAC sublayers.',
    functions: [
      'Framing',
      'Physical addressing (MAC)',
      'Error detection (CRC)',
      'Flow control',
      'Media access control',
    ],
  },
  {
    number: 1,
    name: 'Physical',
    color: 'from-amber-500 to-emerald-600',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/30',
    text: 'text-amber-400',
    icon: '🔌',
    pdu: 'Bits',
    protocols: ['USB', 'Bluetooth', 'Ethernet Physical', 'DSL', 'ISDN'],
    devices: ['Hub', 'Repeater', 'Modem', 'Cable'],
    description: 'Defines electrical, mechanical, and procedural specifications for activating and maintaining the physical link.',
    functions: [
      'Bit transmission',
      'Physical topology definition',
      'Encoding & signaling',
      'Transmission mode (simplex/duplex)',
      'Data rate control',
    ],
  },
];

export default function OSIExplorer() {
  const [expandedLayer, setExpandedLayer] = useState(null);
  const [hoveredLayer, setHoveredLayer] = useState(null);

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            🏗️ OSI Model Explorer
          </h1>
          <p className="text-gray-400 max-w-lg mx-auto">
            Interactive visualization of the 7-layer OSI Reference Model. Click any layer to explore its details.
          </p>
        </motion.div>

        {/* Direction indicators */}
        <div className="flex justify-between items-center mb-4 px-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <ChevronUp className="w-4 h-4" />
            <span>Sender (Top → Bottom)</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Receiver (Bottom → Top)</span>
            <ChevronUp className="w-4 h-4 rotate-180" />
          </div>
        </div>

        {/* OSI Layers */}
        <div className="space-y-2">
          {osiLayers.map((layer, index) => {
            const isExpanded = expandedLayer === layer.number;
            const isHovered = hoveredLayer === layer.number;

            return (
              <motion.div
                key={layer.number}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
              >
                {/* Layer bar */}
                <button
                  onClick={() => setExpandedLayer(isExpanded ? null : layer.number)}
                  onMouseEnter={() => setHoveredLayer(layer.number)}
                  onMouseLeave={() => setHoveredLayer(null)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
                    isExpanded
                      ? `${layer.bg} ${layer.border}`
                      : 'bg-gray-900/50 border-gray-700/30 hover:border-gray-600/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {/* Layer number */}
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${layer.color} flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                        {layer.number}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{layer.icon}</span>
                          <h3 className={`font-semibold text-lg ${isExpanded ? layer.text : 'text-white'}`}>
                            {layer.name} Layer
                          </h3>
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5">
                          PDU: <span className={layer.text}>{layer.pdu}</span>
                          {' · '}
                          {layer.protocols.slice(0, 3).join(', ')}
                          {layer.protocols.length > 3 && '...'}
                        </p>
                      </div>
                    </div>
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className={`w-5 h-5 ${isExpanded ? layer.text : 'text-gray-500'}`} />
                    </motion.div>
                  </div>
                </button>

                {/* Expanded details */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className={`p-6 mt-1 rounded-xl ${layer.bg} border ${layer.border}`}>
                        <p className="text-gray-300 mb-4">{layer.description}</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {/* Functions */}
                          <div>
                            <h4 className={`text-sm font-semibold ${layer.text} mb-2`}>Key Functions</h4>
                            <ul className="space-y-1.5">
                              {layer.functions.map((fn, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                                  <span className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 bg-gradient-to-br ${layer.color}`} />
                                  {fn}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Protocols & Devices */}
                          <div className="space-y-4">
                            <div>
                              <h4 className={`text-sm font-semibold ${layer.text} mb-2`}>Protocols</h4>
                              <div className="flex flex-wrap gap-1.5">
                                {layer.protocols.map(p => (
                                  <span key={p} className="px-2 py-0.5 rounded-md bg-gray-800/60 text-xs text-gray-300 border border-gray-700/30">
                                    {p}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div>
                              <h4 className={`text-sm font-semibold ${layer.text} mb-2`}>Devices</h4>
                              <div className="flex flex-wrap gap-1.5">
                                {layer.devices.map(d => (
                                  <span key={d} className="px-2 py-0.5 rounded-md bg-gray-800/60 text-xs text-gray-300 border border-gray-700/30">
                                    {d}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Data flow visualization */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-10 glass-card p-6 text-center"
        >
          <h3 className="text-lg font-semibold text-white mb-3">📡 Data Encapsulation Flow</h3>
          <div className="flex items-center justify-center gap-2 flex-wrap text-sm">
            {['Data', '→ Segment', '→ Packet', '→ Frame', '→ Bits'].map((step, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + i * 0.15 }}
                className={`px-3 py-1.5 rounded-lg ${
                  i === 0
                    ? 'bg-violet-500/20 text-violet-400 border border-violet-500/30'
                    : i === 1
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                    : i === 2
                    ? 'bg-teal-500/20 text-teal-400 border border-teal-500/30'
                    : i === 3
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                }`}
              >
                {step}
              </motion.span>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-3">
            Each layer adds its own header (encapsulation) as data moves from Application → Physical layer
          </p>
        </motion.div>

        {/* TCP/IP comparison */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-6 glass-card p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4 text-center">OSI vs TCP/IP Model</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-semibold text-cyan-400 mb-3 text-center">OSI (7 Layers)</h4>
              <div className="space-y-1">
                {osiLayers.map(l => (
                  <div key={l.number} className={`p-2 rounded-lg text-center text-xs font-medium ${l.bg} ${l.text} border ${l.border}`}>
                    {l.name}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-violet-400 mb-3 text-center">TCP/IP (4 Layers)</h4>
              <div className="space-y-1">
                <div className="p-2 rounded-lg text-center text-xs font-medium bg-violet-500/10 text-violet-400 border border-violet-500/30" style={{ minHeight: '84px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  Application<br /><span className="text-[10px] text-gray-500">(App + Presentation + Session)</span>
                </div>
                <div className="p-2 rounded-lg text-center text-xs font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  Transport
                </div>
                <div className="p-2 rounded-lg text-center text-xs font-medium bg-teal-500/10 text-teal-400 border border-teal-500/30">
                  Internet
                </div>
                <div className="p-2 rounded-lg text-center text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/30" style={{ minHeight: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  Network Access<br /><span className="text-[10px] text-gray-500">(Data Link + Physical)</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
