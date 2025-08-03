import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { API_URL } from "../utils/api";
import { motion } from "framer-motion";

interface Message {
  sender: "user" | "bot";
  text: string;
}

const FinanceChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg: Message = { sender: "user", text: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post(`${API_URL}/explain`, { 
        question: userMsg.text
      });
      const botMsg: Message = {
        sender: "bot",
        text: res.data.answer ?? "Sorry, I couldn't find an answer to that question.",
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error("Chat error:", err);
      setMessages((prev) => [
        ...prev,
        { 
          sender: "bot", 
          text: "Sorry, I'm having trouble connecting. Please try again later." 
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !loading && input.trim()) {
      handleSend();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen relative overflow-hidden px-6 py-12 flex flex-col max-w-3xl mx-auto"
      style={{
        backgroundImage: "url('/background-image.jpg')",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-[#0f0c29]/90 to-black/90 z-0"></div>

      {/* Glow effects */}
      <div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] bg-purple-500/30 rounded-full blur-[200px] z-0" />
      <div className="absolute bottom-[-200px] right-[-200px] w-[600px] h-[600px] bg-indigo-500/30 rounded-full blur-[200px] z-0" />

      {/* Content */}
      <div className="relative z-10 w-full flex flex-col">
        {/* Header */}
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-400 to-purple-600 bg-clip-text text-transparent">
            Finance Edu Chatbot
          </h1>
          <p className="text-indigo-300 mt-1 text-sm">
            Ask any finance question and get expert explanations
          </p>
        </div>

        {/* Chat window */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex flex-col flex-grow bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-lg overflow-hidden"
          style={{ height: "500px" }}
        >
          <div className="flex-grow overflow-y-auto p-6 bg-gray-900/30">
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-indigo-300">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-gradient-to-r from-indigo-700 to-purple-700 p-6 rounded-full mb-4"
                >
                  <svg
                    className="w-12 h-12 text-indigo-200"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                    />
                  </svg>
                </motion.div>
                <h3 className="text-xl font-medium mb-2">Finance Knowledge Assistant</h3>
                <p className="max-w-md">
                  Ask me anything about stocks, investments, personal finance, or economics.
                  I'm here to help you understand complex financial concepts.
                </p>
              </div>
            ) : (
              messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`mb-4 flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] p-4 rounded-lg ${
                      msg.sender === "user"
                        ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-tr-none shadow-lg"
                        : "bg-gray-700 text-gray-200 rounded-tl-none shadow-inner"
                    }`}
                  >
                    <div className="font-medium text-xs mb-1 select-none">
                      {msg.sender === "user" ? "You" : "Finance Bot"}
                    </div>
                    <div>{msg.text}</div>
                  </div>
                </motion.div>
              ))
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input area */}
          <div className="border-t border-white/30 bg-gray-900/50 p-4 flex rounded-b-xl">
            <input
              type="text"
              className="flex-1 p-3 rounded-l-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Ask a finance question..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
              spellCheck={false}
              autoComplete="off"
            />
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSend}
              disabled={loading || !input.trim()}
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-r-lg disabled:opacity-50 shadow-md flex items-center justify-center"
            >
              {loading ? (
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                />
              ) : (
                "Send"
              )}
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default FinanceChat;
