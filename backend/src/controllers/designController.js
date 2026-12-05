import mongoose from 'mongoose';
import Design from '../models/Design.js';
import Sneaker from '../models/Sneaker.js';
import { ApiError, asyncHandler } from '../middleware/errorHandler.js';
import { normalizeColors, normalizeDesignName } from '../middleware/validate.js';

const SNEAKER_FIELDS = 'name slug description thumbnail modelPath defaultColors customizableParts';

const findDesign = async (id) => {
  if (!mongoose.isValidObjectId(id)) throw new ApiError(400, 'Invalid design id');
  const design = await Design.findById(id).populate('sneakerId', SNEAKER_FIELDS);
  if (!design) throw new ApiError(404, 'Design not found');
  return design;
};

export const listDesigns = asyncHandler(async (_req, res) => {
  const designs = await Design.find()
    .populate('sneakerId', SNEAKER_FIELDS)
    .sort({ createdAt: -1, _id: -1 });
  res.json({ success: true, data: designs });
});

export const getDesign = asyncHandler(async (req, res) => {
  const design = await findDesign(req.params.id);
  res.json({ success: true, data: design });
});

export const createDesign = asyncHandler(async (req, res) => {
  const { name, sneakerId, colors } = req.body ?? {};

  if (!sneakerId || typeof sneakerId !== 'string' || !mongoose.isValidObjectId(sneakerId)) {
    throw new ApiError(400, 'A valid sneakerId is required');
  }

  const sneaker = await Sneaker.findById(sneakerId);
  if (!sneaker) throw new ApiError(404, 'Sneaker not found');

  const design = await Design.create({
    name: normalizeDesignName(name),
    sneakerId: sneaker._id,
    colors: normalizeColors(colors, sneaker),
  });

  await design.populate('sneakerId', SNEAKER_FIELDS);
  res.status(201).json({ success: true, data: design });
});

export const updateDesign = asyncHandler(async (req, res) => {
  const design = await findDesign(req.params.id);
  const { name, colors } = req.body ?? {};

  if (name === undefined && colors === undefined) {
    throw new ApiError(400, 'Provide a name or colours to update');
  }

  if (name !== undefined) design.name = normalizeDesignName(name, { required: false });
  if (colors !== undefined) {
    const sneaker = await Sneaker.findById(design.sneakerId._id ?? design.sneakerId);
    if (!sneaker) throw new ApiError(404, 'Sneaker not found');
    design.colors = normalizeColors(colors, sneaker, { required: false });
  }

  await design.save();
  await design.populate('sneakerId', SNEAKER_FIELDS);
  res.json({ success: true, data: design });
});

export const deleteDesign = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) throw new ApiError(400, 'Invalid design id');
  const design = await Design.findByIdAndDelete(req.params.id);
  if (!design) throw new ApiError(404, 'Design not found');
  res.json({ success: true, data: { id: design._id } });
});
