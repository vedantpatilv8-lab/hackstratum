import 'dotenv/config';
import { MongoClient } from 'mongodb';

const uri = process.env.MONGO_URI;

console.log('MONGO_URI loaded:', Boolean(uri));

const client = new MongoClient(uri, {
  family: 4,

  serverSelectionTimeoutMS: 20000,
  connectTimeoutMS: 20000,

  tls: true,

  directConnection: false,
});

try {
  console.log('\nConnecting using IPv4 + TLS...\n');

  await client.connect();

  console.log('=================================');
  console.log('MONGODB CONNECTION SUCCESS');
  console.log('=================================');

  const db = client.db('hackstratum');

  const result = await db.command({
    ping: 1,
  });

  console.log('\nPING RESULT:', result);

  const collections = await db.listCollections().toArray();

  console.log('\nDatabase:', db.databaseName);

  console.log(
    'Collections:',
    collections.map((collection) => collection.name)
  );

  await client.close();

  console.log('\nConnection closed successfully.');
} catch (error) {
  console.log('\n=================================');
  console.log('MONGODB CONNECTION FAILED');
  console.log('=================================');

  console.log('\nName:', error.name);
  console.log('Message:', error.message);
  console.log('Code:', error.code);

  console.log('\nReason:');
  console.log(error.reason);

  console.log('\nFULL ERROR:');
  console.log(error);

  await client.close().catch(() => {});

  process.exit(1);
}