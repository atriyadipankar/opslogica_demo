"use client";

import { useState, useRef, useEffect } from "react";
import { FiMessageCircle, FiX, FiSend, FiClock, FiMapPin, FiDollarSign, FiCalendar } from "react-icons/fi";
import { chatbotResponses, siteConfig } from "@/data/siteData";

interface Message {
  role: "bot" | "user";
  text: string;
  timestamp: Date;
}

const quickActions = [
  { label: "Office Hours", icon: FiClock, key: "hours" },
  { label: "Our Services", icon: FiCalendar, key: "services" },
  { label: "Locations", icon: FiMapPin, key: "location" },
  { label: "Fees & Costs", icon: FiDollarSign, key: "fees" },
];

function detectIntent(message: string): string {
  const lower = message.toLowerCase();
  if (/(hour|open|close|time|schedule|when)/i.test(lower)) return "hours";
  if (/(service|practice|area|law|help with|speciali)/i.test(lower)) return "services";
  if (/(consult|appointment|book|schedule|meet)/i.test(lower)) return "consultation";
  if (/(where|location|office|address|directions)/i.test(lower)) return "location";
  if (/(cost|fee|price|charge|pay|afford|expensive)/i.test(lower)) return "fees";
  if (/(hi|hello|hey|good morning|good afternoon)/i.test(lower)) return "greeting";
  return "default";
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", text: chatbotResponses.greeting, timestamp: new Date() },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = { role: "user", text: text.trim(), timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Store lead data via API
    storeLead(text.trim());

    setTimeout(() => {
      const intent = detectIntent(text);
      const response = chatbotResponses[intent] || chatbotResponses.default;
      setMessages((prev) => [...prev, { role: "bot", text: response, timestamp: new Date() }]);
      setIsTyping(false);
    }, 800 + Math.random() * 500);
  };

  const storeLead = async (message: string) => {
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "chatbot",
          message,
          timestamp: new Date().toISOString(),
        }),
      });
    } catch {
      // silently fail — lead storage is non-blocking
    }
  };

  const handleQuickAction = (key: string) => {
    const labels: Record<string, string> = {
      hours: "What are your office hours?",
      services: "What services do you offer?",
      location: "Where are your offices located?",
      fees: "How much do your services cost?",
    };
    sendMessage(labels[key] || key);
  };

  return (
    <div className="chatbot-container">
      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-window animate-slide-up">
          {/* Header */}
          <div className="gradient-primary px-5 py-4 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path d="M3 6l9-4 9 4v2H3V6z" />
                  <path d="M4 8v8h3V8M10 8v8h4V8M17 8v8h3V8" />
                  <path d="M2 16h20v2H2z" />
                </svg>
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Sterling & Associates</p>
                <p className="text-white/70 text-xs flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-400 inline-block" />
                  Available 24/7
                </p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition-colors">
              <FiX size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-gray-50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === "user"
                      ? "bg-primary text-white rounded-br-md"
                      : "bg-white text-gray-700 shadow-sm border border-gray-100 rounded-bl-md"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-md shadow-sm border border-gray-100">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          {messages.length <= 2 && (
            <div className="px-4 py-2 flex flex-wrap gap-2 border-t border-gray-100 bg-white">
              {quickActions.map((action) => (
                <button
                  key={action.key}
                  onClick={() => handleQuickAction(action.key)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-primary bg-primary-50
                             rounded-full hover:bg-primary-100 transition-colors"
                >
                  <action.icon size={12} />
                  {action.label}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="px-4 py-3 border-t border-gray-100 bg-white shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 px-4 py-2.5 bg-gray-100 rounded-full text-sm outline-none focus:ring-2 focus:ring-primary/30 transition-all"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="w-10 h-10 rounded-full gradient-primary text-white flex items-center justify-center
                           disabled:opacity-40 hover:opacity-90 transition-all shrink-0"
              >
                <FiSend size={16} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="chatbot-bubble"
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {isOpen ? <FiX size={24} className="text-white" /> : <FiMessageCircle size={24} className="text-white" />}
      </button>
    </div>
  );
}
