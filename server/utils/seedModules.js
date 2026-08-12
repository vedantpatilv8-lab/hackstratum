import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Module from '../models/Module.js';

dotenv.config();

const modules = [
  {
    title: 'Web Security Fundamentals',
    slug: 'web-security-fundamentals',
    description:
      'Learn the fundamentals of web application security, common vulnerabilities, and secure development practices.',
    category: 'web-security',
    difficulty: 'beginner',
    icon: '🌐',
    published: true,
    totalXP: 300,
    estimatedHours: 5,

    topics: [
      {
        title: 'Introduction to Web Security',
        description: 'Understand the basics of web application security.',
        order: 1,

        levels: [
          {
            levelNumber: 1,
            title: 'What is Web Security?',
            description: 'Introduction to web application security.',
            content:
              'Web security focuses on protecting websites and web applications from unauthorized access, data theft, and attacks.',
            xp: 50,
            duration: 20,
          },
          {
            levelNumber: 2,
            title: 'HTTP Fundamentals',
            description: 'Learn how HTTP requests and responses work.',
            content:
              'HTTP is the protocol used by browsers and web servers to communicate. Requests contain methods, headers, and sometimes a body.',
            xp: 50,
            duration: 25,
          },
        ],
      },

      {
        title: 'SQL Injection',
        description: 'Learn the fundamentals of SQL injection vulnerabilities.',
        order: 2,

        levels: [
          {
            levelNumber: 1,
            title: 'Understanding SQL Injection',
            description: 'Learn what SQL injection is and why it happens.',
            content:
              'SQL injection occurs when untrusted user input is incorporated into SQL queries without proper parameterization.',
            xp: 50,
            duration: 30,
          },
          {
            levelNumber: 2,
            title: 'Preventing SQL Injection',
            description: 'Learn secure techniques for preventing SQL injection.',
            content:
              'Parameterized queries and prepared statements separate SQL code from user-supplied data and are a primary defense against SQL injection.',
            xp: 50,
            duration: 30,
          },
        ],
      },

      {
        title: 'Cross-Site Scripting',
        description: 'Learn reflected, stored, and DOM-based XSS.',
        order: 3,

        levels: [
          {
            levelNumber: 1,
            title: 'XSS Fundamentals',
            description: 'Understand how XSS vulnerabilities work.',
            content:
              'Cross-Site Scripting occurs when an application allows attacker-controlled content to execute as code in another users browser.',
            xp: 50,
            duration: 30,
          },
          {
            levelNumber: 2,
            title: 'XSS Prevention',
            description: 'Learn common XSS defenses.',
            content:
              'Output encoding, contextual escaping, safe DOM APIs, and appropriate Content Security Policy configurations can reduce XSS risk.',
            xp: 50,
            duration: 30,
          },
        ],
      },
    ],
  },

  {
    title: 'Linux for Security Professionals',
    slug: 'linux-for-security-professionals',
    description:
      'Learn Linux commands, permissions, processes, networking, and security fundamentals.',
    category: 'linux',
    difficulty: 'beginner',
    icon: '🐧',
    published: true,
    totalXP: 300,
    estimatedHours: 5,

    topics: [
      {
        title: 'Linux Basics',
        description: 'Learn the Linux filesystem and essential commands.',
        order: 1,

        levels: [
          {
            levelNumber: 1,
            title: 'Linux Filesystem',
            description: 'Understand directories and filesystem structure.',
            content:
              'Linux uses a hierarchical filesystem beginning at the root directory /. Important directories include /home, /etc, /var, /usr, and /tmp.',
            xp: 50,
            duration: 25,
          },
          {
            levelNumber: 2,
            title: 'Essential Commands',
            description: 'Learn common Linux commands.',
            content:
              'Common commands include ls, cd, pwd, cp, mv, rm, mkdir, cat, grep, find, and chmod.',
            xp: 50,
            duration: 30,
          },
        ],
      },

      {
        title: 'Linux Permissions',
        description: 'Understand Linux users, groups, and file permissions.',
        order: 2,

        levels: [
          {
            levelNumber: 1,
            title: 'Permission Basics',
            description: 'Learn read, write, and execute permissions.',
            content:
              'Linux permissions are represented using read (r), write (w), and execute (x) permissions for the owner, group, and other users.',
            xp: 50,
            duration: 25,
          },
          {
            levelNumber: 2,
            title: 'chmod and Octal Permissions',
            description: 'Learn how to modify permissions.',
            content:
              'chmod can modify permissions. For example, chmod 755 gives the owner rwx permissions and the group and others r-x permissions.',
            xp: 50,
            duration: 30,
          },
        ],
      },

      {
        title: 'Linux Networking',
        description: 'Learn basic networking commands used by security professionals.',
        order: 3,

        levels: [
          {
            levelNumber: 1,
            title: 'Network Information',
            description: 'Learn commands for inspecting network configuration.',
            content:
              'Commands such as ip addr, ip route, ss, ping, and traceroute can help inspect network configuration and connectivity.',
            xp: 50,
            duration: 30,
          },
          {
            levelNumber: 2,
            title: 'Network Connections',
            description: 'Understand listening ports and connections.',
            content:
              'The ss command can display listening ports and active network connections on a Linux system.',
            xp: 50,
            duration: 25,
          },
        ],
      },
    ],
  },

  {
    title: 'Bug Bounty Fundamentals',
    slug: 'bug-bounty-fundamentals',
    description:
      'Learn the fundamentals of ethical bug bounty hunting and responsible vulnerability research.',
    category: 'bug-bounty',
    difficulty: 'beginner',
    icon: '🐞',
    published: true,
    totalXP: 300,
    estimatedHours: 5,

    topics: [
      {
        title: 'Bug Bounty Basics',
        description: 'Understand bug bounty programs and responsible testing.',
        order: 1,

        levels: [
          {
            levelNumber: 1,
            title: 'What is Bug Bounty?',
            description: 'Learn how vulnerability disclosure programs work.',
            content:
              'Bug bounty programs allow security researchers to report vulnerabilities to organizations according to defined rules and scope.',
            xp: 50,
            duration: 25,
          },
          {
            levelNumber: 2,
            title: 'Understanding Scope',
            description: 'Learn why scope matters.',
            content:
              'Always test only assets and vulnerability classes explicitly authorized by the program. Testing outside scope can be unauthorized.',
            xp: 50,
            duration: 25,
          },
        ],
      },

      {
        title: 'Reconnaissance',
        description: 'Learn the fundamentals of authorized reconnaissance.',
        order: 2,

        levels: [
          {
            levelNumber: 1,
            title: 'Information Gathering',
            description: 'Understand passive reconnaissance.',
            content:
              'Reconnaissance involves collecting information about authorized targets to understand their attack surface.',
            xp: 50,
            duration: 30,
          },
          {
            levelNumber: 2,
            title: 'Attack Surface',
            description: 'Learn how to organize discovered assets.',
            content:
              'An attack surface may include domains, subdomains, applications, APIs, and other assets that are explicitly in scope.',
            xp: 50,
            duration: 30,
          },
        ],
      },

      {
        title: 'Reporting Vulnerabilities',
        description: 'Learn how to write useful vulnerability reports.',
        order: 3,

        levels: [
          {
            levelNumber: 1,
            title: 'Writing a Report',
            description: 'Learn what a good vulnerability report contains.',
            content:
              'A strong report includes a clear title, affected asset, reproduction steps, impact, evidence, and remediation advice.',
            xp: 50,
            duration: 25,
          },
          {
            levelNumber: 2,
            title: 'Responsible Disclosure',
            description: 'Understand responsible vulnerability disclosure.',
            content:
              'Researchers should follow the program rules and disclose vulnerabilities responsibly while minimizing impact on systems and users.',
            xp: 50,
            duration: 25,
          },
        ],
      },
    ],
  },
];

async function seedModules() {
  try {
    console.log('Connecting to MongoDB...');

    await mongoose.connect(process.env.MONGO_URI);

    console.log('MongoDB connected successfully');

    await Module.deleteMany({});

    console.log('Old modules removed');

    const insertedModules = await Module.insertMany(modules);

    console.log(
      `Successfully seeded ${insertedModules.length} modules`
    );

    insertedModules.forEach((module) => {
      console.log(
        `✓ ${module.title} (${module.topics.length} topics)`
      );
    });

    await mongoose.disconnect();

    console.log('MongoDB connection closed');
    console.log('Module seeding completed successfully');

    process.exit(0);
  } catch (error) {
    console.error('Module seeding failed');
    console.error(error);

    await mongoose.disconnect().catch(() => {});

    process.exit(1);
  }
}

seedModules();