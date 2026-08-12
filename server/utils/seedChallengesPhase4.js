import 'dotenv/config';
import mongoose from 'mongoose';
import Challenge from '../models/Challenge.js';
import { challengeCatalog } from './challengeCatalog.js';

async function seedChallengesPhase4() {
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is missing from .env');
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  try {
    let processed = 0;

    for (const challenge of challengeCatalog) {
      await Challenge.findOneAndUpdate(
        { slug: challenge.slug },
        {
          $set: {
            title: challenge.title,
            description: challenge.description,
            category: challenge.category,
            difficulty: challenge.difficulty,
            points: challenge.points,
            flagHash: challenge.flagHash,
            hints: challenge.hints,
            isPro: challenge.isPro,
          },
          $setOnInsert: {
            slug: challenge.slug,
            solvedBy: [],
          },
        },
        {
          upsert: true,
          new: true,
          setDefaultsOnInsert: true,
        }
      );

      processed += 1;
    }

    console.log('========================================');
    console.log('HACKSTRATUM CHALLENGE SEED COMPLETE');
    console.log('========================================');
    console.log(`Challenges processed: ${processed}`);
    console.log('Existing challenge documents were updated by slug.');
    console.log('No global delete operation was performed.');
  } finally {
    await mongoose.disconnect();
    console.log('MongoDB connection closed');
  }
}

seedChallengesPhase4().catch((error) => {
  console.error('Challenge seeding failed:', error);
  process.exit(1);
});
