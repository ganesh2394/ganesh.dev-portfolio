import express from "express";

import {
  getPrimaryResume,
  getAllResumes,
  setPrimaryResume,
  uploadResumes,
  deleteResume,
} from "../controllers/resumeController.js";

import { protectAdmin } from "../middlewares/authMiddleware.js";
import upload from "../middlewares/uploadMiddleware.js";

const router = express.Router();

// PUBLIC ROUTE
// Anyone can access the primary resume.
router.get("/primary", getPrimaryResume);

// ADMIN ONLY ROUTES
router.get("/", protectAdmin, getAllResumes);

router.patch("/:id/primary", protectAdmin, setPrimaryResume);

// ADMIN ONLY: UPLOAD RESUMES
router.post(
  "/upload",
  protectAdmin,
  upload.array("resumes", 10),
  uploadResumes,
);

// ADMIN ONLY: DELETE RESUME
router.delete("/:id", protectAdmin, deleteResume);

export default router;
