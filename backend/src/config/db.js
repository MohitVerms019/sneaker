import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let memoryServer = null;

const redact = (uri) => uri.replace(/\/\/([^@/]+)@/, '//***@');

async function startMemoryDatabase() {
  memoryServer = await MongoMemoryServer.create({
    instance: { dbName: 'nike_3d_studio' },
  });
  const uri = memoryServer.getUri('nike_3d_studio');
  await mongoose.connect(uri);
  console.log('[db] Using in-memory MongoDB for local development');
}

export async function connectDB() {
  const uri = process.env.MONGODB_URI?.trim();

  if (uri) {
    try {
      await mongoose.connect(uri, { serverSelectionTimeoutMS: 3500 });
      console.log(`[db] Connected to MongoDB at ${redact(uri)}`);
      return;
    } catch (error) {
      console.warn(`[db] Could not reach ${redact(uri)} (${error.message})`);
      console.warn('[db] Falling back to an in-memory MongoDB instance.');
    }
  }

  await startMemoryDatabase();
}

export async function disconnectDB() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}

export function dbStatus() {
  const states = ['disconnected', 'connected', 'connecting', 'disconnecting', 'uninitialized'];
  return states[mongoose.connection.readyState] ?? 'unknown';
}
