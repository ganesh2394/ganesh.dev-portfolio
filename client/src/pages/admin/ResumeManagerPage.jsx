import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAdminAuth } from "../../context/AdminAuthContext";
import { toast } from "sonner";

import {
  getAllResumes,
  uploadResumes,
  setPrimaryResume,
  deleteResume,
} from "../../services/resumeService";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

function ResumeManagerPage() {
  const navigate = useNavigate();
  const { logout } = useAdminAuth();
  const fileInputRef = useRef(null);

  // Resume states
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Action states
  const [uploading, setUploading] = useState(false);
  const [processingId, setProcessingId] = useState(null);
  const [loggingOut, setLoggingOut] = useState(false);

  // Messages
  const [uploadError, setUploadError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Get current primary resume
  const primaryResume = useMemo(
    () => resumes.find((resume) => resume.isPrimary) || null,
    [resumes],
  );
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Fetch resumes from MongoDB
  const fetchResumes = async () => {
    try {
      setLoading(true);
      setUploadError("");

      const response = await getAllResumes();

      setResumes(response.resumes || []);
    } catch (error) {
      setUploadError(
        error.response?.data?.message ||
          "Unable to load resumes. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  // Load resumes when page opens
  useEffect(() => {
    fetchResumes();
  }, []);

  // Upload multiple PDF resumes
  const handleUpload = async (event) => {
    const selectedFiles = Array.from(event.target.files || []);

    if (!selectedFiles.length) return;

    const validFiles = [];
    const errors = [];

    selectedFiles.forEach((file) => {
      const isPDF =
        file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf");

      if (!isPDF) {
        errors.push(`${file.name}: PDF files only.`);
        return;
      }

      if (file.size === 0 || file.size > MAX_FILE_SIZE) {
        errors.push(`${file.name}: File must be between 1 byte and 5 MB.`);
        return;
      }

      validFiles.push(file);
    });

    errors.forEach((error) => toast.error(error));

    if (validFiles.length === 0) {
      event.target.value = "";
      return;
    }

    try {
      setUploading(true);

      const response = await uploadResumes(validFiles);

      await fetchResumes();

      toast.success("Resume uploaded successfully!", {
        description: "Your resume is now available in the dashboard.",
        duration: 3000,
      });
    } catch (error) {
      toast.error("Upload failed!", {
        description: "Please check your PDF file and try again.",
        duration: 4000,
      });
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  // Set primary resume
  const handleSetPrimary = async (id) => {
    setProcessingId(id);

    try {
      const response = await setPrimaryResume(id);

      await fetchResumes();

      toast.success("Primary resume updated!", {
        description: "This resume will now be visible to visitors.",
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to update primary resume.",
      );
    } finally {
      setProcessingId(null);
    }
  };

  // Delete resume
  // Open custom delete confirmation modal
  const handleDelete = (resume) => {
    setDeleteTarget(resume);
  };

  // Confirm and delete resume
  const confirmDelete = async () => {
    if (!deleteTarget) return;

    const resume = deleteTarget;

    setProcessingId(resume._id);
    setDeleteTarget(null);

    try {
      await deleteResume(resume._id);

      await fetchResumes();

      toast.success(
        resume.isPrimary ? "Primary resume deleted!" : "Resume deleted!",
        {
          description: resume.isPrimary
            ? "Please select another primary resume."
            : "The resume has been removed successfully.",
          duration: 3000,
        },
      );
    } catch (error) {
      toast.error("Delete failed!", {
        description:
          error.response?.data?.message ||
          "Unable to delete resume. Please try again.",
        duration: 4000,
      });
    } finally {
      setProcessingId(null);
    }
  };

  // Logout
  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      await logout();

      navigate("/secure-admin-login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
      setUploadError("Logout failed. Please try again.");
      setLoggingOut(false);
    }
  };

  // Format file size
  const formatFileSize = (bytes) => {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  // Format upload date
  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#070d19] px-4 py-8 text-slate-100 sm:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <header className="mb-9 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-blue-400">
              PORTFOLIO ADMIN
            </p>

            <h1 className="text-2xl font-bold sm:text-3xl">
              Resume Management
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Manage your professional resume collection.
            </p>
          </div>

          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-red-500 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loggingOut ? "Logging out..." : "Logout"}
          </button>
        </header>

        {/* Primary Resume Overview */}
        <section className="mb-8 rounded-2xl border border-slate-800 bg-[#0d1729] p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">Primary Resume</h2>
              <p className="mt-1 text-sm text-slate-400">
                This is the resume intended for recruiters.
              </p>
            </div>

            <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-400">
              Public Resume
            </span>
          </div>

          {loading ? (
            <p className="py-6 text-center text-sm text-slate-400">
              Loading primary resume...
            </p>
          ) : primaryResume ? (
            <div className="flex flex-col justify-between gap-4 rounded-xl border border-green-500/30 bg-green-500/5 p-4 sm:flex-row sm:items-center">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-2xl">
                  📄
                </div>

                <div className="min-w-0">
                  <h3 className="truncate font-semibold text-white">
                    {primaryResume.fileName}
                  </h3>

                  <p className="mt-1 text-xs text-slate-400">
                    {formatFileSize(primaryResume.fileSize)} · Primary Resume
                  </p>
                </div>
              </div>

              <a
                href={primaryResume.secureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 rounded-lg border border-green-500/30 px-4 py-2 text-center text-sm font-medium text-green-400 transition hover:bg-green-500/10"
              >
                Preview Resume ↗
              </a>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-700 p-6 text-center">
              <p className="font-medium text-slate-300">
                No Primary Resume Selected
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Upload a resume and mark it as Primary.
              </p>
            </div>
          )}
        </section>

        {/* Upload Section */}
        <section className="mb-8 rounded-2xl border border-slate-800 bg-[#0d1729] p-6">
          <div className="mb-5">
            <h2 className="text-lg font-semibold">Upload New Resume</h2>
            <p className="mt-1 text-sm text-slate-400">
              Upload multiple PDF versions of your resume.
            </p>
          </div>

          <div
            onClick={() => !uploading && fileInputRef.current?.click()}
            onKeyDown={(event) => {
              if (!uploading && (event.key === "Enter" || event.key === " ")) {
                event.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            role="button"
            tabIndex={uploading ? -1 : 0}
            aria-disabled={uploading}
            className={`flex min-h-48 flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-700 bg-[#070d19] p-6 text-center transition ${
              uploading
                ? "cursor-not-allowed opacity-60"
                : "cursor-pointer hover:border-blue-500 hover:bg-blue-500/5"
            }`}
          >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-3xl">
              ↑
            </div>

            <h3 className="font-semibold text-slate-200">
              {uploading ? "Uploading resumes..." : "Click to upload resumes"}
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Select one or multiple PDF files
            </p>

            <p className="mt-3 text-xs text-slate-500">
              PDF only · Maximum 5 MB per file
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,application/pdf"
              multiple
              disabled={uploading}
              onChange={handleUpload}
              className="hidden"
              onClick={(event) => event.stopPropagation()}
            />
          </div>
        </section>

        {/* Uploaded Resumes */}
        <section className="rounded-2xl border border-slate-800 bg-[#0d1729] p-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">Uploaded Resumes</h2>
              <p className="mt-1 text-sm text-slate-400">
                Manage and select your preferred resume.
              </p>
            </div>

            <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400">
              {resumes.length} {resumes.length === 1 ? "Resume" : "Resumes"}
            </span>
          </div>

          {loading ? (
            <div className="py-12 text-center text-sm text-slate-400">
              Loading resumes from database...
            </div>
          ) : resumes.length > 0 ? (
            <div className="space-y-3">
              {resumes.map((resume) => (
                <div
                  key={resume._id}
                  className={`rounded-xl border p-4 transition ${
                    resume.isPrimary
                      ? "border-green-500/30 bg-green-500/5"
                      : "border-slate-800 bg-[#070d19] hover:border-slate-700"
                  }`}
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    {/* Resume Information */}
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-red-500/10 text-xl">
                        📄
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="max-w-full truncate text-sm font-semibold text-slate-200">
                            {resume.fileName}
                          </h3>

                          {resume.isPrimary && (
                            <span className="rounded-full bg-green-500/10 px-2 py-1 text-[10px] font-semibold text-green-400">
                              PRIMARY
                            </span>
                          )}
                        </div>

                        <p className="mt-1 text-xs text-slate-500">
                          {formatFileSize(resume.fileSize)}
                          {" · "}
                          {formatDate(resume.createdAt)}
                        </p>
                      </div>
                    </div>

                    {/* Resume Actions */}
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={resume.secureUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-blue-500 hover:text-blue-400"
                      >
                        Preview
                      </a>

                      <a
                        href={resume.secureUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-blue-500 hover:text-blue-400"
                      >
                        Download
                      </a>

                      {!resume.isPrimary && (
                        <button
                          onClick={() => handleSetPrimary(resume._id)}
                          disabled={processingId === resume._id}
                          className="rounded-lg bg-blue-600/10 px-3 py-2 text-xs font-medium text-blue-400 transition hover:bg-blue-600/20 disabled:opacity-50"
                        >
                          {processingId === resume._id
                            ? "Processing..."
                            : "Set Primary"}
                        </button>
                      )}

                      <button
                        onClick={() => handleDelete(resume)}
                        disabled={processingId === resume._id}
                        className="rounded-lg border border-red-500/20 px-3 py-2 text-xs font-medium text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
                      >
                        {processingId === resume._id
                          ? "Processing..."
                          : "Delete"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex min-h-44 flex-col items-center justify-center text-center">
              <div className="mb-3 text-4xl">📁</div>
              <h3 className="font-medium text-slate-300">
                No resumes uploaded yet
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Upload your first PDF resume to get started.
              </p>
            </div>
          )}
        </section>

        <footer className="mt-7 text-center text-xs text-slate-500">
          Private Portfolio Administration
        </footer>
      </div>

      {/* Custom Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-resume-title"
            className="w-full max-w-md rounded-2xl border border-slate-700 bg-[#0d1729] p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-2xl">
              🗑️
            </div>

            <h2
              id="delete-resume-title"
              className="text-xl font-bold text-white"
            >
              Delete Resume?
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-slate-200">
                {deleteTarget.fileName}
              </span>
              ? This action cannot be undone.
            </p>

            {deleteTarget.isPrimary && (
              <p className="mt-3 rounded-lg border border-yellow-500/20 bg-yellow-500/10 p-3 text-xs text-yellow-400">
                This is your Primary Resume. After deleting it, you will need to
                select another resume as Primary.
              </p>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                className="rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-800"
              >
                Cancel
              </button>

              <button
                onClick={confirmDelete}
                disabled={processingId !== null}
                className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ResumeManagerPage;
