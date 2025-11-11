import api from "./api";

// Get all works
export const getAllWorks = async () => {
  const res = await api.get("/works-posted");
  return res.data;
};

// Get one work
export const getWork = async (id) => {
  const res = await api.get(`/works-posted/${id}`);
  return res.data;
};

// Create work
export const createWork = async (data) => {
  const res = await api.post("/works-posted", data);
  return res.data;
};

// Update work
export const updateWork = async (id, data) => {
  const res = await api.put(`/works-posted/${id}`, data);
  return res.data;
};

// Delete work
export const deleteWork = async (id) => {
  await api.delete(`/works-posted/${id}`);
};

// Search works (mới thêm)
export const searchWorks = async (keyword) => {
  const res = await api.get(`/works-posted/search?keyword=${encodeURIComponent(keyword)}`);
  return res.data;
};
