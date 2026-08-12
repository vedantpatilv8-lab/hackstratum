import Module from '../models/Module.js';

const seedLevelQuestions = async () => {
  try {
    console.log('🌱 Seeding level questions...');

    const moduleId = '6a798d44997cdb46158d81a2';
    const topicId = '6a798d44997cdb46158d81a3';
    const levelId = '6a798d44997cdb46158d81a4';

    const questions = [
      {
        question: 'What does the term "cybersecurity" primarily refer to?',
        options: [
          'Protecting systems, networks and data from digital attacks',
          'Writing code for websites',
          'Designing computer hardware',
          'Managing social media accounts',
        ],
        correctIndex: 0,
        explanation:
          'Cybersecurity is the practice of protecting systems, networks, and data from digital attacks, unauthorized access, and damage.',
      },
      {
        question: 'Which of the following best describes a "vulnerability"?',
        options: [
          'A tool used to attack a system',
          'A weakness that can be exploited by a threat',
          'A type of firewall',
          'A password policy',
        ],
        correctIndex: 1,
        explanation:
          'A vulnerability is a weakness in a system that a threat actor can exploit to gain unauthorized access or cause harm.',
      },
      {
        question: 'What is the difference between a "threat" and a "risk"?',
        options: [
          'They are the same thing',
          'A threat is a potential danger; risk is the likelihood and impact of that danger being realized',
          'A risk is a piece of malware; a threat is a firewall rule',
          'A threat only applies to hardware',
        ],
        correctIndex: 1,
        explanation:
          'A threat is any potential danger to a system, while risk measures the probability and impact of that threat actually occurring.',
      },
      {
        question: 'Which of these is an example of "information security" (InfoSec)?',
        options: [
          'Only securing physical servers',
          'Protecting the confidentiality, integrity, and availability of data',
          'Only preventing phishing emails',
          'Installing antivirus software exclusively',
        ],
        correctIndex: 1,
        explanation:
          'Information security focuses on the CIA triad: Confidentiality, Integrity, and Availability of data, regardless of format.',
      },
      {
        question: 'Why is cybersecurity considered important for organizations today?',
        options: [
          'It is only relevant to government agencies',
          'It protects sensitive data, maintains trust, and prevents financial/reputational damage',
          'It is only needed for large corporations',
          'It has no real business impact',
        ],
        correctIndex: 1,
        explanation:
          'Cybersecurity protects sensitive data, maintains customer trust, ensures business continuity, and prevents costly breaches.',
      },
    ];

    const result = await Module.updateOne(
      {
        _id: moduleId,
        'topics._id': topicId,
      },
      {
        $set: {
          'topics.$[topic].levels.$[level].questions': questions,
        },
      },
      {
        arrayFilters: [
          { 'topic._id': topicId },
          { 'level._id': levelId },
        ],
      }
    );

    if (result.matchedCount === 0) {
      console.log('❌ No matching module/topic/level found. Check the IDs.');
    } else {
      console.log(`✅ Seeded ${questions.length} questions into level ${levelId}`);
    }

    console.log('================================');
    console.log('LEVEL QUESTIONS SEED COMPLETED');
    console.log('================================');
  } catch (error) {
    console.error('❌ Level questions seed failed:', error);
  }
};

export default seedLevelQuestions;