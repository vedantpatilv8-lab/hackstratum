import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Challenge from '../models/Challenge.js';
import Course from '../models/Course.js';

import seedLabs from './seedLabs.js';
import seedLevelQuestions from './seedLevelQuestions.js';

dotenv.config();

const challenges = [
  {
    title: 'Basic SQL Injection',
    slug: 'basic-sql-injection',
    description:
      'A login form is vulnerable to SQL injection. The query is: SELECT * FROM users WHERE username=\'INPUT\' AND password=\'INPUT\'. Craft a username that bypasses the password check. Submit the payload you would use as the flag, wrapped as CTF{your_payload}.',
    category: 'sql-injection',
    difficulty: 'easy',
    points: 100,
    flagHash: Challenge.hashFlag("CTF{' OR '1'='1}"),
    hints: ['Think about how the query is built as a string.', "What happens if your input closes the quote early?"],
  },
  {
    title: 'Reflected XSS Basics',
    slug: 'reflected-xss-basics',
    description:
      'A search page reflects your input directly into the HTML without sanitizing it. Find the payload that would trigger an alert box, and submit it as CTF{your_payload}.',
    category: 'xss',
    difficulty: 'easy',
    points: 100,
    flagHash: Challenge.hashFlag('CTF{<script>alert(1)</script>}'),
    hints: ['HTML tags in unsanitized input get rendered by the browser.'],
  },
  {
    title: 'Broken Authentication: JWT None Algorithm',
    slug: 'jwt-none-algorithm',
    description:
      'A server accepts JWTs signed with the "none" algorithm without verifying a signature. What value should the "alg" field in the JWT header be set to, to exploit this? Submit as CTF{value}.',
    category: 'auth-flaws',
    difficulty: 'medium',
    points: 200,
    flagHash: Challenge.hashFlag('CTF{none}'),
    hints: ['Look up JWT algorithm confusion / alg:none attacks.'],
  },
  {
    title: 'Linux Permissions 101',
    slug: 'linux-permissions-101',
    description:
      'A file has permissions -rwxr--r--. What is the numeric (octal) representation of these permissions? Submit as CTF{number}.',
    category: 'linux',
    difficulty: 'easy',
    points: 50,
    flagHash: Challenge.hashFlag('CTF{744}'),
    hints: ['r=4, w=2, x=1. Add them up per group: owner/group/other.'],
  },
  {
    title: 'Caesar Cipher Decode',
    slug: 'caesar-cipher-decode',
    description:
      'Decode this Caesar cipher (shift of 3): "FDHVDU". Submit the decoded word as CTF{word}.',
    category: 'cryptography',
    difficulty: 'easy',
    points: 75,
    flagHash: Challenge.hashFlag('CTF{CAESAR}'),
    hints: ['Shift each letter back by 3 in the alphabet.'],
  },
];

const courses = [
  {
    title: 'Web Security Fundamentals',
    slug: 'web-security-fundamentals',
    description: 'Learn the core concepts behind common web vulnerabilities: injection, XSS, CSRF, and more.',
    category: 'web-security',
    difficulty: 'beginner',
    lessons: [
      { title: 'Introduction to Web Security', content: 'Overview of the OWASP Top 10 and why web security matters.', order: 1 },
      { title: 'Understanding SQL Injection', content: 'How SQL injection works and how to prevent it with parameterized queries.', order: 2 },
      { title: 'Cross-Site Scripting (XSS)', content: 'Reflected, stored, and DOM-based XSS explained with examples.', order: 3 },
    ],
  },
  {
    title: 'Linux for Security Professionals',
    slug: 'linux-for-security',
    description: 'Master the Linux command line, permissions, and system internals used in security work.',
    category: 'linux',
    difficulty: 'beginner',
    lessons: [
      { title: 'Linux File System Basics', content: 'Directory structure, navigation, and file operations.', order: 1 },
      { title: 'Permissions and Ownership', content: 'Understanding chmod, chown, and the permission model.', order: 2 },
    ],
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding');

    await Challenge.deleteMany();
    await Course.deleteMany();

    await Challenge.insertMany(challenges);
    await Course.insertMany(courses);
    
    await seedLabs();
    
    await seedLevelQuestions();

    console.log(`Seeded ${challenges.length} challenges and ${courses.length} courses`);


    console.log(`Seeded ${challenges.length} challenges and ${courses.length} courses`);
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
};

seed();