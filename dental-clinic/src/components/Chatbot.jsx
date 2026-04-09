import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { getChatbotResponse } from '../data/chatbotData';

const quickActions = [
  'Clinic Hours',
  'Our Services',
  'Book Appointment',
  'Insurance Info',
];

function formatTime(date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [hasInteracted, setHasInteracted] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Greeting on mount
  useEffect(() => {
    setMessages([
      {
        sender: 'bot',
        text: "Hello! Welcome to DentaCare Clinic. I'm here to help you with any questions about our services, appointments, or anything else. How can I assist you today?",
        time: new Date(),
      },
    ]);
  }, []);

  // Auto-scroll on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  function handleSend(text) {
    const messageText = text || input.trim();
    if (!messageText) return;

    setHasInteracted(true);

    const userMessage = {
      sender: 'user',
      text: messageText,
      time: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    // Simulate slight delay for bot response
    setTimeout(() => {
      const response = getChatbotResponse(messageText);
      setMessages((prev) => [
        ...prev,
        { sender: 'bot', text: response, time: new Date() },
      ]);
    }, 500);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Chat Window */}
      <div
        className={`w-[380px] max-h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 origin-bottom-right ${
          isOpen
            ? 'scale-100 opacity-100 pointer-events-auto'
            : 'scale-0 opacity-0 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#1a6b5a] to-[#2a9d8f] px-5 py-4 flex items-center justify-between shrink-0">
          <div>
            <h3 className="text-white font-semibold text-base leading-tight">
              DentaCare Assistant
            </h3>
            <p className="text-white/80 text-xs mt-0.5">24/7 Support</p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white/80 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10"
            aria-label="Close chat"
          >
            <X size={20} />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50 min-h-[200px]">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] px-4 py-2.5 text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#1a6b5a] text-white rounded-2xl rounded-br-sm'
                    : 'bg-white text-gray-800 rounded-2xl rounded-bl-sm shadow-sm border border-gray-100'
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.text}</p>
                <p
                  className={`text-[10px] mt-1 ${
                    msg.sender === 'user' ? 'text-white/60' : 'text-gray-400'
                  }`}
                >
                  {formatTime(msg.time)}
                </p>
              </div>
            </div>
          ))}

          {/* Quick Actions */}
          {!hasInteracted && (
            <div className="flex flex-wrap gap-2 pt-1">
              {quickActions.map((action) => (
                <button
                  key={action}
                  onClick={() => handleSend(action)}
                  className="text-xs px-3 py-1.5 rounded-full border border-[#1a6b5a]/30 text-[#1a6b5a] bg-white hover:bg-[#1a6b5a] hover:text-white transition-colors font-medium"
                >
                  {action}
                </button>
              ))}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-3 border-t border-gray-200 bg-white shrink-0">
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
              className="flex-1 px-4 py-2.5 text-sm bg-gray-100 rounded-full outline-none focus:ring-2 focus:ring-[#1a6b5a]/30 transition-shadow"
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim()}
              className="w-10 h-10 flex items-center justify-center bg-[#1a6b5a] text-white rounded-full hover:bg-[#145a4b] transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className={`w-14 h-14 rounded-full bg-[#1a6b5a] text-white flex items-center justify-center shadow-lg hover:bg-[#145a4b] transition-all duration-300 hover:scale-105 ${
          !isOpen ? 'animate-pulse-subtle' : ''
        }`}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Pulse animation style */}
      <style>{`
        @keyframes pulse-subtle {
          0%, 100% { box-shadow: 0 0 0 0 rgba(26, 107, 90, 0.5); }
          50% { box-shadow: 0 0 0 10px rgba(26, 107, 90, 0); }
        }
        .animate-pulse-subtle {
          animation: pulse-subtle 2.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
