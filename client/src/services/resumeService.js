import api from "./api";

// Get all resumes (Admin)
export const getAllResumes = async () => {
  const response = await api.get("/resumes");
  return response.data;
};

// Upload multiple PDF resumes (Admin)
export const uploadResumes = async (files) => {
  const formData = new FormData();

  files.forEach((file) => {
    formData.append("resumes", file);
  });

  const response = await api.post("/resumes/upload", formData);

  return response.data;
};

// Set primary resume (Admin)
export const setPrimaryResume = async (id) => {
  const response = await api.patch(`/resumes/${id}/primary`);

  return response.data;
};

// Delete resume (Admin)
export const deleteResume = async (id) => {
  const response = await api.delete(`/resumes/${id}`);

  return response.data;
};

// Get primary resume (Public)
export const getPrimaryResume = async () => {
  const response = await api.get("/resumes/primary");

  return response.data;
};
