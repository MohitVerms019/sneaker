import mongoose from 'mongoose';
import Sneaker from '../models/Sneaker.js';
import { ApiError, asyncHandler } from '../middleware/errorHandler.js';

export const listSneakers = asyncHandler(async (_req, res) => {
  const sneakers = await Sneaker.find().sort({ createdAt: 1, _id: 1 });
  res.json({ success: true, data: sneakers });
});

export const getSneaker = asyncHandler(async (req, res) => {
  const { id } = req.params;
  let sneaker;

  if (mongoose.isValidObjectId(id)) {
    sneaker = await Sneaker.findById(id);
  } else {
    // The studio route uses a friendly slug (e.g. /studio/air-force-1).
    sneaker = await Sneaker.findOne({ slug: id.toLowerCase() });
  }

  if (!sneaker) throw new ApiError(404, 'Sneaker not found');
  res.json({ success: true, data: sneaker });
});
