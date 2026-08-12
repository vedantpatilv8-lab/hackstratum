import 'dotenv/config';
import { MongoClient } from 'mongodb';

const uri = process.env.MONGO_URI;

console.log('MONGO_URI loaded:', Boolean(uri));

if (!uri) {
  console.error('MONGO_URI is missing from .env');
  process.exit(1);
}

const client = new MongoClient(uri, {
  serverSelectionTimeoutMS: 15000,
  connectTimeoutMS: 15000,
});

try {
  console.log('\nConnecting with native MongoDB driver...\n');

  await client.connect();

  console.log('=================================');
  console.log('MONGODB NATIVE DRIVER: SUCCESS');
  console.log('=================================');

  const db = client.db('hackstratum');

  const collections = await db
    .listCollections()
    .toArray();

  console.log('\nDatabase:', db.databaseName);
  console.log(
    'Collections:',
    collections.map((c) => c.name)
  );

  await client.close();

  console.log('\nConnection closed successfully.');
} catch (error) {
  console.log('\n=================================');
  console.log('MONGODB NATIVE DRIVER: FAILED');
  console.log('=================================');

  console.log('\nName:', error.name);
  console.log('Message:', error.message);
  console.log('Code:', error.code);

  if (error.cause) {
    console.log('\nCAUSE:');
    console.log(error.cause);
  }

  console.log('\nFULL ERROR:');
  console.log(error);

  await client.close().catch(() => {});
  process.exit(1);
}