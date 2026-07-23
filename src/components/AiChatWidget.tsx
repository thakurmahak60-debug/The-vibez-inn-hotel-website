import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Bot, X, Send, Sparkles, User, RefreshCw, PhoneCall, 
  BedDouble, Utensils, CalendarDays, ShieldCheck, ChevronRight, MessageSquare
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
}

interface AiChatWidgetProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: (type?: "room" | "table" | "banquet") => void;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: "init-1",
    role: "assistant",
    text: "Namaste & Welcome to Hotel The Vibez Inn! 🌸 I am Vibez Concierge, your personal AI assistant. How can I help you with room stays, Kaidikhana dining, or event hall bookings today?",
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }
];

const SUGGESTED_QUESTIONS = [
  { text: "What are the room rates & amenities?", type: "room" },
  { text: "Kaidikhana restaurant timings & menu", type: "table" },
  { text: "AC Banquet Hall for birthday parties", type: "banquet" },
  { text: "Check-in, parking & pet policy", type: "policy" }
];

export default function AiChatWidget({ isOpen, onClose, onOpenBooking }: AiChatWidgetProps) {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isLoading) return;

    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      role: "user",
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInputValue("");
    setIsLoading(true);

    try {
      // Map history for server payload
      const payloadMessages = updatedMessages.map(m => ({
        role: m.role,
        text: m.text
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payloadMessages })
      });

      if (!res.ok) {
        throw new Error("API response error");
      }

      const data = await res.json();
      const replyText = data.text || "Thank you for asking! How else can I assist your visit to Hotel The Vibez Inn?";

      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        role: "assistant",
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error("Chat error:", err);
      const fallbackMsg: Message = {
        id: `err-${Date.now()}`,
        role: "assistant",
        text: "I am having a brief connection issue, but you can always book rooms or reserve tables directly using our booking form or by calling our desk at +91 94251 51000!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const resetChat = () => {
    setMessages(INITIAL_MESSAGES);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.95 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          id="ai-chat-window"
          className="fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-2rem)] h-[550px] max-h-[80vh] rounded-2xl bg-[#1C1C1C] border border-[#C8A96A]/30 shadow-2xl flex flex-col overflow-hidden text-[#FAF8F4]"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#1C1C1C] via-[#2A261F] to-[#1C1C1C] px-5 py-4 border-b border-[#C8A96A]/20 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 rounded-xl bg-gradient-to-br from-[#C8A96A] to-[#8C6D31] flex items-center justify-center shadow-md">
                <Bot className="h-5 w-5 text-black" />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 bg-emerald-500 rounded-full border-2 border-[#1C1C1C]" />
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-serif font-bold text-white tracking-wide">
                    Vibez AI Concierge
                  </h3>
                  <span className="text-[9px] px-1.5 py-0.5 bg-[#C8A96A]/20 text-[#C8A96A] border border-[#C8A96A]/30 rounded font-mono uppercase">
                    AI
                  </span>
                </div>
                <p className="text-[10px] text-gray-400 font-light flex items-center gap-1">
                  <Sparkles className="h-2.5 w-2.5 text-[#C8A96A]" />
                  <span>24/7 Virtual Assistant</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={resetChat}
                title="Reset conversation"
                id="ai-chat-reset-btn"
                className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
              <button
                onClick={onClose}
                title="Close chat"
                id="ai-chat-close-btn"
                className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Quick Action Navigation Strip */}
          <div className="bg-black/40 px-3 py-2 border-b border-white/5 flex items-center justify-around gap-1 shrink-0 text-[10px]">
            <button
              onClick={() => onOpenBooking("room")}
              className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/5 hover:bg-[#C8A96A]/20 hover:text-[#C8A96A] text-gray-300 transition-colors cursor-pointer"
            >
              <BedDouble className="h-3 w-3 text-[#C8A96A]" />
              <span>Book Rooms</span>
            </button>
            <button
              onClick={() => onOpenBooking("table")}
              className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/5 hover:bg-[#C8A96A]/20 hover:text-[#C8A96A] text-gray-300 transition-colors cursor-pointer"
            >
              <Utensils className="h-3 w-3 text-[#C8A96A]" />
              <span>Reserve Table</span>
            </button>
            <button
              onClick={() => onOpenBooking("banquet")}
              className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/5 hover:bg-[#C8A96A]/20 hover:text-[#C8A96A] text-gray-300 transition-colors cursor-pointer"
            >
              <CalendarDays className="h-3 w-3 text-[#C8A96A]" />
              <span>Banquets</span>
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs font-sans">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${isUser ? "flex-row-reverse" : "flex-row"}`}
                >
                  <div
                    className={`h-7 w-7 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                      isUser
                        ? "bg-[#C8A96A] text-black"
                        : "bg-white/10 text-[#C8A96A] border border-[#C8A96A]/30"
                    }`}
                  >
                    {isUser ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
                  </div>

                  <div className={`space-y-1 max-w-[80%] ${isUser ? "text-right" : "text-left"}`}>
                    <div
                      className={`p-3 rounded-2xl text-xs leading-relaxed font-light ${
                        isUser
                          ? "bg-[#C8A96A] text-black rounded-tr-none font-medium shadow"
                          : "bg-[#2A2A2A] text-gray-200 border border-white/5 rounded-tl-none shadow"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <div className="text-[9px] text-gray-500 font-mono px-1">
                      {msg.timestamp}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Typing indicator */}
            {isLoading && (
              <div className="flex gap-3 text-left">
                <div className="h-7 w-7 rounded-full bg-white/10 text-[#C8A96A] border border-[#C8A96A]/30 flex items-center justify-center shrink-0">
                  <Bot className="h-3.5 w-3.5" />
                </div>
                <div className="p-3 bg-[#2A2A2A] rounded-2xl rounded-tl-none border border-white/5 text-gray-400 flex items-center gap-1.5">
                  <span className="h-2 w-2 bg-[#C8A96A] rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <span className="h-2 w-2 bg-[#C8A96A] rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <span className="h-2 w-2 bg-[#C8A96A] rounded-full animate-bounce" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          {messages.length <= 3 && (
            <div className="px-4 py-2 border-t border-white/5 bg-black/20 text-left shrink-0">
              <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider block mb-1.5">
                Suggested Questions:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {SUGGESTED_QUESTIONS.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(q.text)}
                    id={`ai-suggested-q-${idx}`}
                    className="text-[10px] px-2.5 py-1 bg-white/5 hover:bg-[#C8A96A]/20 hover:border-[#C8A96A]/40 border border-white/10 rounded-full text-gray-300 hover:text-white transition-all cursor-pointer flex items-center gap-1"
                  >
                    <span>{q.text}</span>
                    <ChevronRight className="h-2.5 w-2.5 text-[#C8A96A]" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Box */}
          <div className="p-3 bg-[#171717] border-t border-white/10 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Ask Vibez Assistant..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                id="ai-chat-input"
                disabled={isLoading}
                className="flex-1 bg-black/50 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#C8A96A] transition-colors disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isLoading}
                id="ai-chat-send-btn"
                className="p-2.5 rounded-xl bg-[#C8A96A] hover:bg-[#b09255] text-black font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
            <div className="flex items-center justify-between mt-2 px-1 text-[9px] text-gray-500 font-mono">
              <span className="flex items-center gap-1">
                <ShieldCheck className="h-2.5 w-2.5 text-emerald-500" />
                <span>Verified Hotel Concierge</span>
              </span>
              <a href="tel:+919425151000" className="hover:text-[#C8A96A] transition-colors flex items-center gap-1">
                <PhoneCall className="h-2.5 w-2.5" />
                <span>+91 94251 51000</span>
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
