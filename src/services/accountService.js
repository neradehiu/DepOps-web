import api from "./api";

// Get all users (dùng cho UserList.jsx)
export const getAllUsers = async () => {
  const res = await api.get("/account/all");
  return res.data;
};

// Get one user (dùng cho Profile.jsx)
export const getUser = async (id) => {
  const res = await api.get(`/account/${id}`);
  return res.data;
};

// Create user (dùng cho CreateUserForm.jsx)
export const createUser = async (data) => {
  const res = await api.post("/account/create", data);
  return res.data;
};

// Update user
export const updateUser = async (id, data) => {
  const res = await api.put(`/account/update/${id}`, data);
  return res.data;
};

// Search users
export const searchUsers = async (keyword) => {
  const res = await api.get(`/account/search?keyword=${encodeURIComponent(keyword)}`);
  return res.data;
};

// Delete user (nếu backend hỗ trợ)
export const deleteUser = async (id) => {
  await api.delete(`/account/${id}`);
};
