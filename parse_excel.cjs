const XLSX = require('xlsx');
const path = require('path');
const fs = require('fs');

const topicKeywords = {
  'Introduction to Computer Networks': [
    'uses of computer network', 'network hardware', 'topology', 'topologies', 'collision domain',
    'broadcast domain', 'LAN', 'WAN', 'MAN', 'PAN', 'internet', 'intranet', 'extranet',
    'peer-to-peer', 'client-server', 'network type', 'advantages of network',
    'computer network', 'networking', 'network architecture', 'network classification',
    'bandwidth', 'throughput', 'latency', 'data rate', 'modem', 'network model',
    'simplex', 'half-duplex', 'full-duplex', 'multiplexing', 'demultiplexing',
    'communication', 'data sharing', 'resource sharing', 'network component',
    'uses of network', 'purpose of network', 'collaboration'
  ],
  'Reference Models': [
    'OSI model', 'TCP/IP model', 'protocol', 'layer', 'encapsulation', 'PDU',
    'protocol data unit', 'comparison of OSI', 'seven layer', '7 layer', 'five layer',
    'presentation layer', 'session layer', 'application layer in OSI',
    'network layer in OSI', 'transport layer in OSI', 'data link layer in OSI',
    'physical layer in OSI', 'reference model', 'ISO', 'header', 'trailer',
    'service access point', 'SAP', 'decapsulation'
  ],
  'Physical Layer': [
    'transmission media', 'wireless media', 'hub', 'switch', 'router',
    'fiber optic', 'coaxial', 'twisted pair', 'cable', 'infrared', 'radio wave',
    'microwave', 'satellite', 'bluetooth', 'wi-fi', 'wireless transmission',
    'guided media', 'unguided media', 'signal', 'modulation', 'encoding',
    'NRZ', 'Manchester', 'analog', 'digital', 'attenuation', 'noise',
    'repeater', 'amplifier', 'frequency', 'wavelength', 'electromagnetic',
    'bandwidth of cable', 'optical fiber', 'STP', 'UTP', 'shielded',
    'unshielded', 'RJ45', 'connector', 'physical topology', 'network interface card',
    'NIC', 'line-of-sight', 'propagation'
  ],
  'Data Link Layer': [
    'MAC address', 'ethernet', 'framing', 'error detection', 'CRC',
    'flow control', 'ALOHA', 'CSMA/CD', 'CSMA/CA', 'stop and wait', 'stop-and-wait',
    'sliding window', 'go-back-n', 'selective repeat', 'ARQ', 'parity',
    'checksum', 'hamming', 'bit stuffing', 'byte stuffing', 'frame',
    'LLC', 'data link', 'access control', 'token passing', 'token ring',
    'TDMA', 'FDMA', 'CDMA', 'collision detection', 'collision avoidance',
    'PPP', 'point-to-point', 'HDLC', 'bridge', 'spanning tree',
    'virtual LAN', 'VLAN', 'media access', 'multiple access', 'channel allocation',
    'piggybacking', 'acknowledgement', 'ACK', 'NAK', 'bit error', 'error correction'
  ],
  'Network Layer': [
    'IPv4', 'IPv6', 'routing', 'subnetting', 'ARP', 'ICMP', 'IGMP',
    'IP address', 'subnet mask', 'default gateway', 'network address',
    'broadcast address', 'classful', 'classless', 'CIDR', 'NAT',
    'network address translation', 'datagram', 'packet', 'TTL',
    'time to live', 'fragmentation', 'reassembly', 'IP header',
    'logical address', 'network layer', 'forwarding', 'next hop',
    'routing table', 'supernetting', 'DHCP', 'ping', 'traceroute',
    'loopback', 'private IP', 'public IP', 'class A', 'class B', 'class C',
    'class D', 'class E', 'multicast', 'unicast', 'broadcast IP',
    'network ID', 'host ID', 'address resolution'
  ],
  'Routing Protocols': [
    'RIP', 'OSPF', 'EIGRP', 'BGP', 'static routing', 'dynamic routing',
    'distance vector', 'link state', 'path vector', 'autonomous system',
    'routing protocol', 'metric', 'hop count', 'convergence',
    'routing algorithm', 'Dijkstra', 'Bellman-Ford', 'count to infinity',
    'split horizon', 'poison reverse', 'route poisoning', 'hold-down',
    'administrative distance', 'exterior gateway', 'interior gateway',
    'IGP', 'EGP', 'AS', 'area', 'backbone area', 'stub area',
    'IGRP', 'routing loop', 'load balancing'
  ],
  'Transport Layer': [
    'TCP', 'UDP', 'congestion control', 'QoS', 'TCP connection',
    'three-way handshake', '3-way handshake', 'port number', 'socket',
    'segment', 'reliable delivery', 'unreliable', 'connectionless',
    'connection-oriented', 'flow control transport', 'window size',
    'sequence number', 'acknowledgment number', 'SYN', 'FIN', 'ACK flag',
    'retransmission', 'timeout', 'round trip time', 'RTT',
    'slow start', 'congestion avoidance', 'fast retransmit',
    'fast recovery', 'TCP Reno', 'TCP Tahoe', 'AIMD',
    'well-known port', 'registered port', 'dynamic port',
    'multiplexing transport', 'demultiplexing transport',
    'transport layer', 'real-time', 'streaming', 'video streaming',
    'voice over', 'VoIP'
  ],
  'Application Layer': [
    'DNS', 'SMTP', 'FTP', 'WWW', 'HTTP', 'HTTPS', 'email', 'web',
    'domain name', 'URL', 'URI', 'web browser', 'web server',
    'IMAP', 'POP3', 'TELNET', 'SSH', 'SNMP', 'TFTP',
    'application layer protocol', 'client server application',
    'peer to peer application', 'HTML', 'hypertext',
    'remote login', 'file transfer', 'mail', 'name resolution',
    'domain name system', 'recursive query', 'iterative query',
    'root server', 'TLD', 'authoritative', 'caching DNS',
    'proxy', 'cookie', 'session', 'persistent connection',
    'non-persistent', 'MIME', 'CGI', 'REST', 'API',
    'web page', 'website', 'download', 'upload'
  ],
  'Network Security': [
    'cryptography', 'firewall', 'VPN', 'digital signature', 'PGP',
    'encryption', 'decryption', 'cipher', 'plaintext', 'ciphertext',
    'symmetric', 'asymmetric', 'public key', 'private key', 'RSA',
    'DES', 'AES', 'hash', 'MD5', 'SHA', 'certificate',
    'authentication', 'authorization', 'integrity', 'confidentiality',
    'non-repudiation', 'SSL', 'TLS', 'IPSec', 'security protocol',
    'intrusion detection', 'IDS', 'IPS', 'malware', 'virus',
    'worm', 'trojan', 'denial of service', 'DoS', 'DDoS',
    'phishing', 'man-in-the-middle', 'spoofing', 'sniffing',
    'network security', 'access control', 'PKI', 'Kerberos',
    'digital certificate', 'CA', 'key exchange', 'Diffie-Hellman',
    'secure', 'privacy', 'tunnel', 'VPN tunnel'
  ]
};

function classifyQuestion(questionText) {
  const text = questionText.toLowerCase();
  let bestTopic = 'General';
  let bestScore = 0;
  for (const [topic, keywords] of Object.entries(topicKeywords)) {
    let score = 0;
    for (const keyword of keywords) {
      if (text.includes(keyword.toLowerCase())) {
        score += keyword.length;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestTopic = topic;
    }
  }
  return bestTopic;
}

function parseQ1(filePath) {
  const wb = XLSX.readFile(filePath);
  const data = XLSX.utils.sheet_to_json(wb.Sheets['Sheet1'], { header: 1 });
  const questions = [];
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    if (!row || !row[1]) continue;
    const question = String(row[1]).trim();
    const options = [
      String(row[2] || '').trim(),
      String(row[3] || '').trim(),
      String(row[4] || '').trim(),
      String(row[5] || '').trim()
    ];
    const answerIndex = parseInt(row[6]) - 1;
    if (question && options.every(o => o) && answerIndex >= 0 && answerIndex <= 3) {
      questions.push({ question, options, answer: answerIndex, source: 'Q1' });
    }
  }
  return questions;
}

function parseQ2(filePath) {
  const wb = XLSX.readFile(filePath);
  const data = XLSX.utils.sheet_to_json(wb.Sheets['Sheet1'], { header: 1 });
  const questions = [];
  const letterToIndex = { 'A': 0, 'B': 1, 'C': 2, 'D': 3 };
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    if (!row || !row[1]) continue;
    const question = String(row[1]).trim();
    const options = [
      String(row[2] || '').trim(),
      String(row[3] || '').trim(),
      String(row[4] || '').trim(),
      String(row[5] || '').trim()
    ];
    const answerLetter = String(row[7] || '').trim().toUpperCase();
    const answerIndex = letterToIndex[answerLetter];
    if (question && options.filter(o => o).length >= 4 && answerIndex !== undefined) {
      questions.push({ question, options: options.slice(0, 4), answer: answerIndex, source: 'Q2' });
    }
  }
  return questions;
}

const q1 = parseQ1(path.join(__dirname, 'data/CN Q1.xlsx'));
const q2 = parseQ2(path.join(__dirname, 'data/CN Q2.xlsx'));
const allQuestions = [...q1, ...q2];
const seen = new Set();
const unique = [];
allQuestions.forEach(q => {
  const key = q.question.toLowerCase().replace(/\s+/g, ' ').trim();
  if (!seen.has(key)) {
    seen.add(key);
    unique.push(q);
  }
});

const finalQuestions = unique.map((q, i) => ({
  id: i + 1,
  topic: classifyQuestion(q.question),
  question: q.question,
  options: q.options,
  answer: q.answer
}));

const topicDist = {};
finalQuestions.forEach(q => {
  topicDist[q.topic] = (topicDist[q.topic] || 0) + 1;
});

console.log(`Total questions: ${finalQuestions.length}`);
console.log('Topic distribution:');
Object.entries(topicDist).sort((a, b) => b[1] - a[1]).forEach(([topic, count]) => {
  console.log(`  ${topic}: ${count}`);
});

fs.writeFileSync(
  path.join(__dirname, 'src', 'data', 'questions.json'),
  JSON.stringify(finalQuestions, null, 2)
);
console.log('Wrote src/data/questions.json');
