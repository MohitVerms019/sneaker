import mongoose from 'mongoose';

const hexColor = /^#[0-9A-Fa-f]{6}$/;

const sneakerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true, trim: true },
    thumbnail: { type: String, required: true },
    modelPath: { type: String, required: true },
    defaultColors: {
      type: Object,
      required: true,
      validate: {
        validator(value) {
          if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
          return Object.values(value).every((color) => typeof color === 'string' && hexColor.test(color));
        },
        message: 'defaultColors must map part names to six-digit hex colours',
      },
    },
    customizableParts: {
      type: [String],
      required: true,
      validate: {
        validator(value) {
          return Array.isArray(value) && value.length > 0;
        },
        message: 'A sneaker must expose at least one customizable part',
      },
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        ret.defaultColors = { ...ret.defaultColors };
        return ret;
      },
    },
  }
);

export default mongoose.model('Sneaker', sneakerSchema);
