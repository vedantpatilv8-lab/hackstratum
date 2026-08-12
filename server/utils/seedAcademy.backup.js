import 'dotenv/config';
import mongoose from 'mongoose';

import LearningPath from '../models/LearningPath.js';
import Module from '../models/Module.js';
import Lesson from '../models/Lesson.js';
import Achievement from '../models/Achievement.js';

import {
  academyCatalog,
  achievementCatalog,
} from './content/catalog.js';

import { expandedAcademyCatalog } from './content/expandedCatalog.js';
import { megaAcademyCatalog } from './content/megaCatalog.js';

const academy = [
  ...academyCatalog,
  ...expandedAcademyCatalog,
  ...megaAcademyCatalog,
];

function makeLessonSlug(moduleSlug, level) {
  const titleSlug = level.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  return `${moduleSlug}-${level.levelNumber}-${titleSlug}`;
}

function cleanQuestions(questions = []) {
  return questions.map((question) => ({
    question: question.question,
    options: question.options,
    correctIndex: question.correctIndex,
    explanation: question.explanation || '',
  }));
}

function cleanTopics(topics = []) {
  return topics.map((topic) => ({
    title: topic.title,
    description: topic.description || '',
    order: topic.order || 0,

    levels: (topic.levels || []).map((level) => ({
      levelNumber: level.levelNumber,
      title: level.title,
      description: level.description || '',
      content: level.content || '',
      xp: level.xp || 0,
      duration: level.duration || 0,
      completed: false,
      questions: cleanQuestions(level.questions || []),
    })),
  }));
}

async function upsertModule(moduleData) {
  return Module.findOneAndUpdate(
    { slug: moduleData.slug },

    {
      $set: {
        title: moduleData.title,
        description:
          moduleData.description ||
          `Professional ${moduleData.title} training.`,
        category: moduleData.category,
        difficulty: moduleData.difficulty,
        icon: moduleData.icon,
        topics: cleanTopics(moduleData.topics),
        totalXP: moduleData.totalXP || 0,
        estimatedHours: moduleData.estimatedHours || 0,
        published: moduleData.published !== false,
      },
    },

    {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    }
  );
}

async function upsertLesson(
  module,
  level,
  order
) {
  return Lesson.findOneAndUpdate(
    {
      slug: makeLessonSlug(module.slug, level),
    },

    {
      $set: {
        title: level.title,
        description: level.description || '',
        content: level.content || '',
        module: module._id,
        order,
        difficulty: module.difficulty,
        xp: level.xp || 0,
        estimatedMinutes: level.duration || 0,
        visualExplanation: '',
        published: true,
      },
    },

    {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    }
  );
}

async function upsertLearningPath(
  pathData,
  moduleIds
) {
  return LearningPath.findOneAndUpdate(
    { slug: pathData.slug },

    {
      $set: {
        title: pathData.title,
        description: pathData.description,
        category: pathData.category,
        icon: pathData.icon,
        difficulty: pathData.difficulty,
        modules: moduleIds,

        totalXP: (pathData.modules || []).reduce(
          (total, module) =>
            total + (module.totalXP || 0),
          0
        ),

        estimatedHours:
          pathData.estimatedHours || 0,

        published: true,
      },
    },

    {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    }
  );
}

async function upsertAchievement(
  achievement
) {
  return Achievement.findOneAndUpdate(
    { slug: achievement.slug },

    {
      $set: {
        name: achievement.name,
        description: achievement.description,
        icon: achievement.icon,
        xpReward: achievement.xpReward,
        requirement: achievement.requirement,
        rarity: achievement.rarity,
        published: true,
      },
    },

    {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    }
  );
}

async function seedAcademy() {
  if (!process.env.MONGO_URI) {
    throw new Error(
      'MONGO_URI is missing from .env'
    );
  }

  console.log(
    'Connecting to MongoDB...'
  );

  await mongoose.connect(
    process.env.MONGO_URI
  );

console.log('MongoDB HOST:', mongoose.connection.host);
console.log('MongoDB DATABASE:', mongoose.connection.name);

  console.log(
    'MongoDB connected successfully.'
  );

  let moduleCount = 0;
  let lessonCount = 0;
  let questionCount = 0;

  try {
    /*
     * =========================================
     * LEARNING PATHS + MODULES + LESSONS
     * =========================================
     */

    for (const pathData of academy) {
      const moduleIds = [];

      for (const moduleData of pathData.modules || []) {
        const module =
          await upsertModule(moduleData);

        moduleIds.push(module._id);
        moduleCount++;

        let lessonOrder = 1;

        for (
          const topic of moduleData.topics || []
        ) {
          for (
            const level of topic.levels || []
          ) {
            await upsertLesson(
              module,
              level,
              lessonOrder
            );

            lessonOrder++;

            questionCount +=
              (level.questions || []).length;

            lessonCount++;
          }
        }
      }

      await upsertLearningPath(
        pathData,
        moduleIds
      );
    }

    /*
     * =========================================
     * ACHIEVEMENTS
     * =========================================
     */

    for (
      const achievement of achievementCatalog
    ) {
      await upsertAchievement(
        achievement
      );
    }

    /*
     * =========================================
     * RESULTS
     * =========================================
     */

    console.log('');
    console.log(
      '========================================'
    );
    console.log(
      'HACKSTRATUM ACADEMY SEED COMPLETE'
    );
    console.log(
      '========================================'
    );

    console.log(
      `Learning Paths: ${academy.length}`
    );

    console.log(
      `Modules processed: ${moduleCount}`
    );

    console.log(
      `Lessons processed: ${lessonCount}`
    );

    console.log(
      `Questions processed: ${questionCount}`
    );

    console.log(
      `Achievements: ${achievementCatalog.length}`
    );

    console.log('');
    console.log(
      'Existing documents were updated by slug.'
    );

    console.log(
      'No global delete operation was performed.'
    );
  } catch (error) {
    console.error(
      'Academy seeding failed:'
    );

    console.error(error);

    throw error;
  } finally {
    await mongoose.disconnect();

    console.log(
      'MongoDB connection closed.'
    );
  }
}

seedAcademy().catch(() => {
  process.exit(1);
});