import { useEffect, useState, useRef } from "react";
import { Stomp } from "@stomp/stompjs";
import SockJS from "sockjs-client";

const ChatPage = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const stompRef = useRef(null);
  const username = localStorage.getItem("username");

  useEffect(() => {
    const socket = new SockJS("https://fwfedevhieu.duckdns.org/ws");
    const stompClient = Stomp.over(socket);
    stompClient.connect({}, () => {
      stompClient.subscribe("/topic/chat/group", (msg) => {
        const data = JSON.parse(msg.body);
        setMessages(prev => [...prev, data]);
      });
    });
    stompRef.current = stompClient;

    return () => stompClient.disconnect();
  }, []);

  const sendMessage = () => {
    if (!input.trim()) return;
    const message = { content: input };
    stompRef.current.send("/app/chat.group", {}, JSON.stringify(message));
    setInput("");
  };

  return (
    <div className="p-4 max-w-xl mx-auto">
      <h1 className="text-xl font-bold mb-4">Chat nhóm</h1>
      <div className="border p-2 h-96 overflow-y-auto mb-2">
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
  );
};

export default ChatPage;
