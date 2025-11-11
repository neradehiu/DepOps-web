import api from "./api";

// Lấy tin nhắn private
export const getPrivateChatHistory = async (user, limit = 50) => {
  const res = await api.get(`/chat/chat/history/private?user=${user}&limit=${limit}`);
  return res.data;
};

// Lấy hộp thư private
export const getPrivateInbox = async (myUsername) => {
  const res = await api.get(`/chat/chat/private/inbox?myUsername=${myUsername}`);
  return res.data;
};

// Đánh dấu đã đọc
export const markMessageAsRead = async (id) => {
  const res = await api.put(`/chat/mark-read/${id}`);
  return res.data;
};

// Lấy tin nhắn nhận được
export const getReceivedMessages = async () => {
  const res = await api.get("/chat/received");
  return res.data;
};
