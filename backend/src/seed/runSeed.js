import 'dotenv/config';
import { connectDB, disconnectDB } from '../config/db.js';
import { seedSneakers } from './sneakerSeedService.js';

try {
  await connectDB();
  await seedSneakers();
} catch (error) {
  console.error('[seed] Failed:', error.message);
  process.exitCode = 1;
} finally {
  await disconnectDB();
}
