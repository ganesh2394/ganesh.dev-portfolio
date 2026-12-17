import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    fileName: {
      type: String,
      required: true,
      trim: true,
    },

    publicId: {
      type: String,
      required: true,
      unique: true,
    },

    secureUrl: {
      type: String,
      required: true,
    },

    fileSize: {
      type: Number,
      required: true,
    },

    isPrimary: {
      type: Boolean,
      default: false,
    },

    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

// Only one resume can be primary.
resumeSchema.index(
  { isPrimary: 1 },
  {
    unique: true,
    partialFilterExpression: {
      isPrimary: true,
    },
  },
);

const Resume = mongoose.model("Resume", resumeSchema);

export default Resume;
