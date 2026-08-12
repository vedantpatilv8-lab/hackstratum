import mongoose from 'mongoose';
import Lab from '../models/Lab.js';

const labs = [
  {
    title: 'Linux Permissions 101',
    slug: 'linux-permissions-101',
    description:
      'Learn how Linux file permissions work and convert symbolic permissions into octal notation.',
    category: 'linux',
    difficulty: 'easy',
    points: 50,
    icon: '🐧',
    objective:
      'Determine the octal representation of the Linux permission string -rwxr--r--.',
    terminal: [
      '$ ls -l secret.txt',
      '-rwxr--r-- 1 analyst analyst 42 secret.txt',
      '$ chmod ??? secret.txt',
    ],
    flag: 'CTF{linux_permissions_744}',
    hints: [
      {
        text: 'Read = 4, Write = 2, Execute = 1.',
        cost: 5,
      },
      {
        text: 'The owner has rwx permissions.',
        cost: 10,
      },
      {
        text: 'Group and others have r-- permissions.',
        cost: 15,
      },
    ],
    isPro: false,
    isPublished: true,
  },

  {
    title: 'Network Recon',
    slug: 'network-recon',
    description:
      'Perform basic network reconnaissance and identify a service running on a target port.',
    category: 'networking',
    difficulty: 'easy',
    points: 75,
    icon: '🌐',
    objective:
      'Identify the service commonly associated with TCP port 22.',
    terminal: [
      '$ nmap -sV 10.10.10.20',
      'PORT     STATE SERVICE',
      '22/tcp   open  ?',
      '80/tcp   open  http',
    ],
    flag: 'CTF{ssh_port_22}',
    hints: [
      {
        text: 'Think about secure remote administration.',
        cost: 5,
      },
      {
        text: 'TCP port 22 is strongly associated with one protocol.',
        cost: 10,
      },
    ],
    isPro: false,
    isPublished: true,
  },

  {
    title: 'Web Reconnaissance',
    slug: 'web-reconnaissance',
    description:
      'Inspect basic HTTP information and identify a successful HTTP response.',
    category: 'web',
    difficulty: 'easy',
    points: 100,
    icon: '🌐',
    objective:
      'Identify the HTTP status code that represents a successful request.',
    terminal: [
      '$ curl -I http://target.local',
      'HTTP/1.1 200 OK',
      'Server: HackStratum',
    ],
    flag: 'CTF{http_200_ok}',
    hints: [
      {
        text: 'Successful HTTP responses belong to the 2xx range.',
        cost: 5,
      },
      {
        text: 'Think about the most common successful response.',
        cost: 10,
      },
    ],
    isPro: false,
    isPublished: true,
  },

  {
    title: 'SQL Injection Basics',
    slug: 'sql-injection-basics',
    description:
      'Understand why directly concatenating user input into SQL queries creates a serious security vulnerability.',
    category: 'web-security',
    difficulty: 'medium',
    points: 150,
    icon: '💉',
    objective:
      'Identify the vulnerability caused by unsanitized user input being inserted directly into a SQL query.',
    terminal: [
      "$ username = 'admin'",
      "$ query = \"SELECT * FROM users WHERE username = '\" + username + \"'\"",
      '$ database.execute(query)',
    ],
    flag: 'CTF{sql_injection}',
    hints: [
      {
        text: 'The vulnerability involves database queries.',
        cost: 10,
      },
      {
        text: 'User-controlled input is being concatenated into SQL.',
        cost: 20,
      },
    ],
    isPro: false,
    isPublished: true,
  },

  {
    title: 'Hashing Fundamentals',
    slug: 'hashing-fundamentals',
    description:
      'Learn why password systems use salts and how salts help protect stored password hashes.',
    category: 'cryptography',
    difficulty: 'medium',
    points: 150,
    icon: '🔐',
    objective:
      'Identify the value added to passwords before hashing to make identical passwords produce different hashes.',
    terminal: [
      "$ password = 'hunter2'",
      '$ salt = random_bytes(16)',
      '$ hash = password_hash(password + salt)',
    ],
    flag: 'CTF{password_salt}',
    hints: [
      {
        text: 'It is normally randomly generated.',
        cost: 10,
      },
      {
        text: 'It helps prevent identical passwords from producing identical stored hashes.',
        cost: 20,
      },
    ],
    isPro: false,
    isPublished: true,
  },

  {
    title: 'Log Investigation',
    slug: 'log-investigation',
    description:
      'Analyze authentication events and identify suspicious repeated login attempts.',
    category: 'defensive-security',
    difficulty: 'medium',
    points: 200,
    icon: '📡',
    objective:
      'Identify the attack pattern represented by many failed authentication attempts against the same account.',
    terminal: [
      '10:31:01 LOGIN FAILED user=admin ip=10.10.10.5',
      '10:31:02 LOGIN FAILED user=admin ip=10.10.10.5',
      '10:31:03 LOGIN FAILED user=admin ip=10.10.10.5',
      '10:31:04 LOGIN FAILED user=admin ip=10.10.10.5',
      '10:31:05 LOGIN FAILED user=admin ip=10.10.10.5',
    ],
    flag: 'CTF{brute_force}',
    hints: [
      {
        text: 'Look at the repeated authentication failures.',
        cost: 10,
      },
      {
        text: 'The attacker is repeatedly trying credentials.',
        cost: 20,
      },
    ],
    isPro: false,
    isPublished: true,
  },

  {
    title: 'JWT Security',
    slug: 'jwt-security',
    description:
      'Understand the structure of JSON Web Tokens and how their integrity is protected.',
    category: 'web-security',
    difficulty: 'hard',
    points: 250,
    icon: '🎫',
    objective:
      'Identify the JWT component responsible for verifying the integrity of the token.',
    terminal: [
      '$ echo "eyJhbGciOiJIUzI1NiJ9..."',
      '$ jwt.decode(token)',
      '{ header, payload, signature }',
    ],
    flag: 'CTF{jwt_signature}',
    hints: [
      {
        text: 'A JWT has three major sections.',
        cost: 15,
      },
      {
        text: 'The final section is responsible for integrity verification.',
        cost: 25,
      },
    ],
    isPro: false,
    isPublished: true,
  },

  {
    title: 'Incident Response',
    slug: 'incident-response',
    description:
      'Respond to a simulated compromise while preserving evidence and limiting further damage.',
    category: 'blue-team',
    difficulty: 'hard',
    points: 300,
    icon: '🚨',
    objective:
      'Identify the first response action that should be taken to limit the spread of an active security incident.',
    terminal: [
      '[ALERT] Suspicious process detected',
      '[ALERT] Outbound connection to unknown host',
      '[ALERT] Credential theft suspected',
      '[STATUS] Incident active',
    ],
    flag: 'CTF{incident_isolation}',
    hints: [
      {
        text: 'The incident is currently active.',
        cost: 15,
      },
      {
        text: 'Think about stopping the attacker from causing additional damage.',
        cost: 25,
      },
    ],
    isPro: false,
    isPublished: true,
  },

  {
    title: 'HackStratum Final Breach',
    slug: 'hackstratum-final-breach',
    description:
      'Complete a multi-stage cybersecurity assessment covering reconnaissance, web security and defensive analysis.',
    category: 'red-team',
    difficulty: 'insane',
    points: 500,
    icon: '☠️',
    objective:
      'Identify the security weakness described in the final mission briefing.',
    terminal: [
      '$ ./hackstratum-recon',
      '[+] Target discovered',
      '[+] Web service identified',
      '[+] Authentication endpoint found',
      '[+] Security assessment required',
      '$ ./final-check',
      '[?] Identify the vulnerability',
    ],
    flag: 'CTF{final_breach}',
    hints: [
      {
        text: 'Review the information gathered during reconnaissance.',
        cost: 25,
      },
      {
        text: 'Look for the common security weakness connecting the stages.',
        cost: 50,
      },
    ],
    isPro: true,
    isPublished: true,
  },
];

const seedLabs = async () => {
  try {
    console.log('🌱 Starting lab seed...');

    for (const labData of labs) {
      const existingLab = await Lab.findOne({
        slug: labData.slug,
      });

      if (existingLab) {
        await Lab.findByIdAndUpdate(
          existingLab._id,
          labData,
          {
            new: true,
            runValidators: true,
          }
        );

        console.log(`🔄 Updated: ${labData.title}`);
      } else {
        await Lab.create(labData);

        console.log(`✅ Created: ${labData.title}`);
      }
    }

    console.log('');
    console.log('================================');
    console.log('LAB SEED COMPLETED');
    console.log('================================');
    console.log(`Total labs: ${labs.length}`);
    console.log('');
  } catch (error) {
    console.error('❌ Lab seed failed:', error);
  }
};

export default seedLabs;