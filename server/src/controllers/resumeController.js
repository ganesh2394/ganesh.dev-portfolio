import Resume from "../models/Resume.js";
import cloudinary from "../config/cloudinary.js";
import path from "path";
import { randomUUID } from "crypto";

// Upload PDF buffer to Cloudinary
const uploadToCloudinary = (file) => {
  return new Promise((resolve, reject) => {
    const originalName = path.parse(file.originalname).name;

    const safeName = originalName.replace(/[^a-zA-Z0-9-_]/g, "-").slice(0, 50);

    const publicId = `${randomUUID()}-${safeName}.pdf`;

    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "portfolio/resumes",
        public_id: publicId,
        resource_type: "raw",
        overwrite: false,
      },
      (error, result) => {
        if (error) {
          return reject(error);
        }

        resolve(result);
      },
    );

    uploadStream.end(file.buffer);
  });
};

// GET PUBLIC PRIMARY RESUME
export const getPrimaryResume = async (req, res, next) => {
  try {
    const resume = await Resume.findOne({
      isPrimary: true,
    }).select("fileName secureUrl fileSize createdAt");

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "No primary resume available.",
      });
    }

    return res.status(200).json({
      success: true,
      resume,
    });
  } catch (error) {
    next(error);
  }
};

// GET ALL RESUMES (ADMIN ONLY)
export const getAllResumes = async (req, res, next) => {
  try {
    const resumes = await Resume.find().sort({ createdAt: -1 }).select("-__v");

    return res.status(200).json({
      success: true,
      count: resumes.length,
      resumes,
    });
  } catch (error) {
    next(error);
  }
};

// SET PRIMARY RESUME (ADMIN ONLY)
export const setPrimaryResume = async (req, res, next) => {
  try {
    const { id } = req.params;

    const resume = await Resume.findById(id);

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found.",
      });
    }

    if (resume.isPrimary) {
      return res.status(200).json({
        success: true,
        message: "This resume is already primary.",
        resume,
      });
    }

    // Remove primary status from all resumes first.
    await Resume.updateMany(
      { isPrimary: true },
      { $set: { isPrimary: false } },
    );

    // Set selected resume as primary.
    resume.isPrimary = true;
    await resume.save();

    return res.status(200).json({
      success: true,
      message: "Primary resume updated successfully.",
      resume,
    });
  } catch (error) {
    next(error);
  }
};

// UPLOAD MULTIPLE RESUMES (ADMIN ONLY)
export const uploadResumes = async (req, res, next) => {
  const uploadedAssets = [];

  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please select at least one PDF file.",
      });
    }

    // Validate actual PDF file signature
    for (const file of req.files) {
      if (!file.buffer.subarray(0, 5).equals(Buffer.from("%PDF-"))) {
        return res.status(400).json({
          success: false,
          message: `${file.originalname} is not a valid PDF file.`,
        });
      }
    }

    // Upload files to Cloudinary
    for (const file of req.files) {
      const result = await uploadToCloudinary(file);

      uploadedAssets.push({
        publicId: result.public_id,
        secureUrl: result.secure_url,
        fileName: file.originalname,
        fileSize: file.size,
        isPrimary: false,
        uploadedBy: req.admin._id,
      });
    }

    // Save uploaded file details in MongoDB
    const savedResumes = await Resume.insertMany(uploadedAssets);

    return res.status(201).json({
      success: true,
      message: "Resumes uploaded successfully.",
      count: savedResumes.length,
      resumes: savedResumes,
    });

  } catch (error) {
    // Remove Cloudinary files if database saving fails
    await Promise.all(
      uploadedAssets.map((asset) =>
        cloudinary.uploader.destroy(asset.publicId, {
          resource_type: "raw",
        }).catch(() => null)
      )
    );

    next(error);
  }
};

// DELETE RESUME (ADMIN ONLY)
export const deleteResume = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Find resume in MongoDB
    const resume = await Resume.findById(id);

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found.",
      });
    }

    // Delete PDF from Cloudinary
    const cloudinaryResult = await cloudinary.uploader.destroy(
      resume.publicId,
      {
        resource_type: "raw",
      }
    );

    if (cloudinaryResult.result !== "ok" &&
        cloudinaryResult.result !== "not found") {
      return res.status(500).json({
        success: false,
        message: "Failed to delete resume from Cloudinary.",
      });
    }

    // Delete resume from MongoDB
    await Resume.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Resume deleted successfully.",
      deletedResume: {
        id: resume._id,
        fileName: resume.fileName,
      },
    });

  } catch (error) {
    next(error);
  }
};