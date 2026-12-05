import mongoose from 'mongoose';

const designSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Design name is required'],
      trim: true,
      maxlength: [60, 'Design name cannot exceed 60 characters'],
      minlength: [1, 'Design name is required'],
    },
    sneakerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Sneaker',
      required: true,
      index: true,
    },
    colors: {
      type: Object,
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        ret.colors = { ...ret.colors };
        return ret;
      },
    },
  }
);

export default mongoose.model('Design', designSchema);
