import 'dotenv/config';
import mongoose from 'mongoose';
import Lab from '../models/Lab.js';
import { labCatalog } from './content/labCatalog.js';

async function seedLabsPhase4() {
  if (!process.env.MONGO_URI) throw new Error('MONGO_URI is missing from .env');
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  try {
    let processed = 0;
    for (const lab of labCatalog) {
      await Lab.findOneAndUpdate(
        { slug: lab.slug },
        {
          $set: {
            title: lab.title,
            description: lab.description,
            category: lab.category,
            difficulty: lab.difficulty,
            points: lab.points,
            objective: lab.objective,
            flag: lab.flag,
            hints: lab.hints,
            terminal: lab.terminal,
            published: lab.published,
          },
          $setOnInsert: { slug: lab.slug },
        },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
      processed++;
    }
    console.log(`Labs processed: ${processed}`);
  } finally {
    await mongoose.disconnect();
    console.log('MongoDB connection closed');
  }
}

seedLabsPhase4().catch((error) => {
  console.error(error);
  process.exit(1);
});
