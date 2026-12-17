import multer from "multer";
import path from "path";
// temporarily storage : update code after getting cloudinary credential
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const extension = path.extname(file.originalname).toLowerCase();

  if (file.mimetype === "application/pdf" && extension === ".pdf") {
    return cb(null, true);
  }

  cb(new Error("Only PDF files are allowed."));
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
    files: 10, // Maximum 10 files per request
  },
});

export default upload;
