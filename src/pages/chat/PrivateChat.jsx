import { useEffect, useState, useRef } from "react";
import { Stomp } from "@stomp/stompjs";
import SockJS from "sockjs-client";
import { getPrivateInbox, getPrivateChatHistory, markMessageAsRead } from "../../services/chatService";

const PrivateChat = () => {
  const [inbox, setInbox] = useState([]);
  const [currentChat, setCurrentChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const stompRef = useRef(null);
  const username = localStorage.getItem("username");

  useEffect(() => {
    getPrivateInbox(username).then(setInbox);
    const socket = new SockJS("https://fwfedevhieu.duckdns.org/ws");
    const stompClient = Stomp.over(socket);
    stompClient.connect({}, () => {
      stompClient.subscribe(`/user/${username}/queue/messages`, (msg) => {
        const data = JSON.parse(msg.body);
        if (data.sender === currentChat || data.receiver === currentChat) {
          setMessages(prev => [...prev, data]);
        }
      });
    });
    stompRef.current = stompClient;
    return () => stompClient.disconnect();
  }, [username, currentChat]);

  const selectChat = (chatUser) => {
    setCurrentChat(chatUser);
    getPrivateChatHistory(chatUser).then(setMessages);
  };

  const sendMessage = () => {
    if (!input.trim() || !currentChat) return;
    const message = { content: input, receiver: currentChat };
    stompRef.current.send("/app/chat.private", {}, JSON.stringify(message));
    setInput("");
  };

  const markRead = (id) => {
    markMessageAsRead(id);
  };

  return (
    <div className="flex gap-4 p-4">
      <div className="w-1/4 border p-2">
        <h2 className="font-bold mb-2">Hộp thư</h2>
        {inbox.map(user => (
          <div
            key={user}
            onClick={() => selectChat(user)}
            className={`p-2 cursor-pointer ${currentChat === user ? "bg-gray-200" : ""}`}
          >
            {user}
          </div>
        ))}
      </div>
      <div className="w-3/4 flex flex-col">
        <h2 className="font-bold mb-2">{currentChat || "Chọn người để chat"}</h2>
        <div className="border flex-1 p-2 h-96 overflow-y-auto mb-2">
          {messages.map((msg, idx) => (
            <div key={idx} className={`mb-2 ${msg.sender === username ? "text-right" : "text-left"}`}>
              <strong>{msg.sender}</strong>: {msg.content}
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            className="border p-2 flex-1 rounded"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Nhập tin nhắn..."
          />
          <button onClick={sendMessage} className="bg-blue-500 text-white px-4 rounded">Gửi</button>
        </div>
      </div>
    </div>
  );
};

export default PrivateChat;
