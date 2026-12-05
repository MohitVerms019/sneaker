import Sneaker from '../models/Sneaker.js';
import { sneakerSeed } from './sneakerSeed.js';

/**
 * Upsert the four catalogue entries. Safe to call on every boot: existing
 * designs keep pointing at the same documents.
 */
export async function seedSneakers() {
  // Sequential upserts keep the catalogue in the documented order.
  for (const sneaker of sneakerSeed) {
    await Sneaker.findOneAndUpdate(
      { slug: sneaker.slug },
      { $set: sneaker },
      { upsert: true, new: true, setDefaultsOnInsert: true, runValidators: true }
    );
  }
  const count = await Sneaker.countDocuments();
  console.log(`[seed] Sneaker catalogue ready (${count} entries)`);
  return count;
}
