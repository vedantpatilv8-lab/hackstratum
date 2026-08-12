import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Quiz from '../models/Quiz.js';

dotenv.config();

const quizzes = [
  {
    title: 'HTTP Status Codes',
    category: 'web-security',
    difficulty: 'beginner',
    question: 'Which HTTP status code indicates that authentication is required but was not provided?',
    options: ['403 Forbidden', '401 Unauthorized', '404 Not Found', '500 Internal Server Error'],
    correctIndex: 1,
    explanation: '401 Unauthorized means the request lacks valid authentication credentials. 403 Forbidden means the server understood the request but refuses to authorize it, even with valid credentials.',
  },
  {
    title: 'SQL Injection Basics',
    category: 'web-security',
    difficulty: 'beginner',
    question: 'What is the primary defense against SQL injection attacks?',
    options: ['Using HTTPS', 'Parameterized queries / prepared statements', 'Strong passwords', 'Firewalls'],
    correctIndex: 1,
    explanation: 'Parameterized queries separate SQL code from data, so user input is never interpreted as executable SQL, which is the root cause of injection vulnerabilities.',
  },
  {
    title: 'XSS Types',
    category: 'web-security',
    difficulty: 'intermediate',
    question: 'Which type of XSS involves the malicious script being permanently stored on the target server?',
    options: ['Reflected XSS', 'DOM-based XSS', 'Stored XSS', 'Blind XSS'],
    correctIndex: 2,
    explanation: 'Stored XSS occurs when malicious input is saved on the server and served to other users later, unlike reflected XSS which requires the payload in the request itself.',
  },
  {
    title: 'OWASP Top 10',
    category: 'owasp',
    difficulty: 'beginner',
    question: 'Which OWASP Top 10 category involves failures in enforcing what authenticated users are allowed to do?',
    options: ['Broken Access Control', 'Insecure Design', 'Security Misconfiguration', 'Vulnerable Components'],
    correctIndex: 0,
    explanation: 'Broken Access Control refers to failures in enforcing permissions, such as accessing another user\u2019s data by changing an ID in a URL.',
  },
  {
    title: 'Linux File Permissions',
    category: 'linux',
    difficulty: 'beginner',
    question: 'What does the permission set "rwxr-xr--" mean for the "other" users group?',
    options: ['Read, write, execute', 'Read only', 'Read and execute', 'No permissions'],
    correctIndex: 1,
    explanation: 'The permission string splits into owner (rwx), group (r-x), other (r--). The last three characters mean "other" users can only read the file.',
  },
  {
    title: 'Networking Fundamentals',
    category: 'networking',
    difficulty: 'beginner',
    question: 'Which OSI layer is responsible for routing packets between different networks?',
    options: ['Layer 2 (Data Link)', 'Layer 3 (Network)', 'Layer 4 (Transport)', 'Layer 7 (Application)'],
    correctIndex: 1,
    explanation: 'Layer 3, the Network layer, handles logical addressing (IP addresses) and routing across different networks.',
  },
  {
    title: 'Encryption Basics',
    category: 'cryptography',
    difficulty: 'beginner',
    question: 'What is the key difference between symmetric and asymmetric encryption?',
    options: [
      'Symmetric is always faster',
      'Symmetric uses one shared key; asymmetric uses a public/private key pair',
      'Asymmetric cannot be broken',
      'There is no difference',
    ],
    correctIndex: 1,
    explanation: 'Symmetric encryption uses the same key for encryption and decryption. Asymmetric encryption uses a mathematically linked public/private key pair.',
  },
  {
    title: 'Cloud Security',
    category: 'cloud-security',
    difficulty: 'intermediate',
    question: 'What is the most common cause of cloud data breaches according to industry reports?',
    options: ['Zero-day exploits', 'Misconfigured storage/access controls', 'Nation-state attacks', 'Hardware failures'],
    correctIndex: 1,
    explanation: 'Misconfigurations, such as publicly exposed storage buckets, are consistently the leading cause of cloud breaches.',
  },
  {
    title: 'Bug Bounty Basics',
    category: 'bug-bounty',
    difficulty: 'beginner',
    question: 'What does "scope" mean in a bug bounty program?',
    options: [
      'The payout amount',
      'The assets and vulnerability types explicitly authorized for testing',
      'The number of researchers allowed',
      'The severity rating system',
    ],
    correctIndex: 1,
    explanation: 'Scope defines exactly which domains and vulnerability classes you are authorized to test. Testing outside scope is unauthorized access.',
  },
  {
    title: 'Authentication vs Authorization',
    category: 'web-security',
    difficulty: 'beginner',
    question: 'What is the key difference between authentication and authorization?',
    options: [
      'They are the same thing',
      'Authentication verifies identity; authorization determines permissions',
      'Authorization happens first',
      'Authentication only applies to admins',
    ],
    correctIndex: 1,
    explanation: 'Authentication answers "who are you?" while authorization answers "what are you allowed to do?"',
  },
  {
    title: 'CSRF Attacks',
    category: 'web-security',
    difficulty: 'intermediate',
    question: 'What does a CSRF attack primarily exploit?',
    options: [
      'Weak passwords',
      'The browser automatically sending cookies with cross-site requests',
      'Unencrypted traffic',
      'Outdated software',
    ],
    correctIndex: 1,
    explanation: 'CSRF exploits browsers automatically attaching cookies to requests, tricking the server into thinking the request is legitimate.',
  },
  {
    title: 'Firewalls',
    category: 'networking',
    difficulty: 'beginner',
    question: 'What is the main purpose of a firewall?',
    options: ['Encrypt data in transit', 'Filter network traffic based on defined rules', 'Detect malware signatures', 'Manage user passwords'],
    correctIndex: 1,
    explanation: 'Firewalls control incoming and outgoing traffic based on predetermined security rules.',
  },
  {
    title: 'Phishing Recognition',
    category: 'bug-bounty',
    difficulty: 'beginner',
    question: 'Which of these is the strongest indicator of a phishing email?',
    options: ['It has a company logo', 'It creates urgency and asks you to click a link to verify credentials', 'It is written in plain text', 'It comes from a known contact'],
    correctIndex: 1,
    explanation: 'Urgency combined with a credential-harvesting link is a classic phishing pattern.',
  },
  {
    title: 'Password Hashing',
    category: 'web-security',
    difficulty: 'intermediate',
    question: 'Why should passwords be hashed with a salt rather than hashed alone?',
    options: ['Salting makes hashing faster', 'Salting prevents precomputed rainbow table attacks by making each hash unique', 'Salting encrypts the password reversibly', 'Salting is only needed for short passwords'],
    correctIndex: 1,
    explanation: 'A unique salt per password ensures identical passwords produce different hashes, defeating rainbow table lookups.',
  },
  {
    title: 'DNS Basics',
    category: 'networking',
    difficulty: 'beginner',
    question: 'What is the primary function of DNS?',
    options: ['Encrypting web traffic', 'Translating domain names into IP addresses', 'Blocking malicious websites', 'Compressing network packets'],
    correctIndex: 1,
    explanation: 'DNS resolves human-readable domain names into the numeric IP addresses computers use.',
  },
  {
    title: 'Security Misconfiguration',
    category: 'owasp',
    difficulty: 'beginner',
    question: 'Which of the following is an example of security misconfiguration?',
    options: ['Using a strong password policy', 'Leaving default admin credentials unchanged on a production server', 'Encrypting database backups', 'Enabling two-factor authentication'],
    correctIndex: 1,
    explanation: 'Security misconfiguration includes leaving default credentials or unnecessary features enabled.',
  },
  {
    title: 'Zero-Day Vulnerabilities',
    category: 'web-security',
    difficulty: 'advanced',
    question: 'What defines a "zero-day" vulnerability?',
    options: ['A vulnerability that takes zero days to exploit', 'A vulnerability unknown to the vendor with no available patch', 'A vulnerability only affecting day-old software', 'A vulnerability that self-resolves'],
    correctIndex: 1,
    explanation: 'A zero-day is a flaw unknown to the vendor, meaning defenders have had zero days to prepare a fix.',
  },
  {
    title: 'VPN Fundamentals',
    category: 'networking',
    difficulty: 'beginner',
    question: 'What is the primary security benefit of using a VPN?',
    options: ['It makes your internet connection faster', 'It creates an encrypted tunnel for your traffic, hiding it from your local network/ISP', 'It removes all malware from your device', 'It blocks all incoming connections automatically'],
    correctIndex: 1,
    explanation: 'A VPN encrypts traffic between your device and the VPN server, preventing your local network or ISP from viewing it.',
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for quiz seeding');
    await Quiz.deleteMany();
    await Quiz.insertMany(quizzes);
    console.log(`Seeded ${quizzes.length} quizzes`);
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
};

seed();