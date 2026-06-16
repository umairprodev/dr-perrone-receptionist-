import React, { useState, useRef, useEffect } from 'react';
import { X, Send, MessageCircle, Minimize2, Sparkles } from 'lucide-react';
import {
  getAIResponse,
  LEAD_FLOW,
  LEAD_PROMPTS,
  shouldStartLeadFlow,
  PRACTICE_INFO,
} from '../data/dentalKnowledge';

const INITIAL_MESSAGE = {
  id: 1,
  sender: 'ai',
  text: "Hello! 👋 I'm Aria, the AI receptionist for **Dr. Marielaina Perrone DDS** in Henderson, NV. I'm here 24/7 to answer your questions and help book your visit.\n\nWhat can I help you with today?",
  time: new Date(),
};

const QUICK_REPLIES = [
  'Porcelain Veneers',
  'Dental Implants',
  'Smile Makeover',
  'Teeth Whitening',
  'Botox / Aesthetics',
  'Dental Emergency 🚨',
  'Book Appointment',
  'Hours & Location',
];

function formatText(text) {
  // Bold **text**
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? <strong key={i} className="font-semibold">{part}</strong> : part
  );
}

function ChatMessage({ message }) {
  const isAI = message.sender === 'ai';

  return (
    <div className={`flex gap-3 mb-4 ${isAI ? 'justify-start' : 'justify-end'} animate-fade-in`}>
      {isAI && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
          <Sparkles size={14} className="text-white" />
        </div>
      )}
      <div className={isAI ? 'chat-bubble-ai' : 'chat-bubble-user'}>
        <p className="text-sm leading-relaxed whitespace-pre-line">
          {isAI ? formatText(message.text) : message.text}
        </p>
        <p className={`text-xs mt-1 ${isAI ? 'text-gray-400' : 'text-yellow-100/70'}`}>
          {message.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex gap-3 mb-4 items-end">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center flex-shrink-0 shadow-sm">
        <Sparkles size={14} className="text-white" />
      </div>
      <div className="chat-bubble-ai flex items-center gap-1.5 py-4 px-5">
        <div className="typing-dot" />
        <div className="typing-dot" />
        <div className="typing-dot" />
      </div>
    </div>
  );
}

export default function ChatWidget({ isOpen, onClose, onLeadCaptured }) {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [leadFlow, setLeadFlow] = useState(LEAD_FLOW.IDLE);
  const [leadData, setLeadData] = useState({});
  const [showQuickReplies, setShowQuickReplies] = useState(true);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  const addMessage = (text, sender = 'ai') => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender, text, time: new Date() },
    ]);
  };

  const simulateAIResponse = (responseText, delay = 1200) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      addMessage(responseText, 'ai');
    }, delay);
  };

  const processLeadFlow = (userInput) => {
    const trimmed = userInput.trim();

    switch (leadFlow) {
      case LEAD_FLOW.COLLECTING_NAME:
        setLeadData((prev) => ({ ...prev, name: trimmed }));
        setLeadFlow(LEAD_FLOW.COLLECTING_PHONE);
        simulateAIResponse(LEAD_PROMPTS[LEAD_FLOW.COLLECTING_PHONE](trimmed));
        return true;

      case LEAD_FLOW.COLLECTING_PHONE:
        setLeadData((prev) => ({ ...prev, phone: trimmed }));
        setLeadFlow(LEAD_FLOW.COLLECTING_EMAIL);
        simulateAIResponse(LEAD_PROMPTS[LEAD_FLOW.COLLECTING_EMAIL]);
        return true;

      case LEAD_FLOW.COLLECTING_EMAIL:
        setLeadData((prev) => ({ ...prev, email: trimmed }));
        setLeadFlow(LEAD_FLOW.COLLECTING_SERVICE);
        simulateAIResponse(LEAD_PROMPTS[LEAD_FLOW.COLLECTING_SERVICE]);
        return true;

      case LEAD_FLOW.COLLECTING_SERVICE:
        setLeadData((prev) => ({ ...prev, service: trimmed }));
        setLeadFlow(LEAD_FLOW.COLLECTING_TIME);
        simulateAIResponse(LEAD_PROMPTS[LEAD_FLOW.COLLECTING_TIME]);
        return true;

      case LEAD_FLOW.COLLECTING_TIME:
        setLeadData((prev) => ({ ...prev, preferredTime: trimmed }));
        setLeadFlow(LEAD_FLOW.COLLECTING_URGENCY);
        simulateAIResponse(LEAD_PROMPTS[LEAD_FLOW.COLLECTING_URGENCY]);
        return true;

      case LEAD_FLOW.COLLECTING_URGENCY: {
        const finalData = {
          ...leadData,
          urgency: trimmed,
          timestamp: new Date().toISOString(),
          id: Date.now(),
        };
        setLeadData(finalData);
        setLeadFlow(LEAD_FLOW.COMPLETE);

        // Save to localStorage (demo)
        const existing = JSON.parse(localStorage.getItem('drperrone_leads') || '[]');
        localStorage.setItem('drperrone_leads', JSON.stringify([finalData, ...existing]));

        // Notify parent
        if (onLeadCaptured) onLeadCaptured(finalData);

        // -----------------------------------------------
        // INTEGRATION POINT: Send lead to CRM/email/SMS
        // -----------------------------------------------
        // await fetch('/api/leads', { method: 'POST', body: JSON.stringify(finalData) });
        // await sendgrid.send({ to: 'dr@drperrone.com', subject: 'New Patient Lead', ...});
        // await twilio.messages.create({ to: '+17024582929', body: `New lead: ${finalData.name}` });
        // await axios.post('https://app.gohighlevel.com/v1/contacts/', finalData);
        // -----------------------------------------------

        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          addMessage(
            `Perfect, thank you ${finalData.name}! 🎉\n\nHere's a summary of what I've captured:\n\n📋 **Name:** ${finalData.name}\n📞 **Phone:** ${finalData.phone}\n✉️ **Email:** ${finalData.email}\n🦷 **Interest:** ${finalData.service}\n🗓️ **Preferred time:** ${finalData.preferredTime}\n⚡ **Urgency:** ${finalData.urgency}\n\nOur team has been notified and will contact you shortly to confirm your appointment. We look forward to welcoming you to Dr. Perrone's practice! 😊`,
            'ai'
          );
        }, 1800);

        setTimeout(() => {
          addMessage(
            `✅ **Lead sent to CRM** *(demo mode)*\n\nIn the live version, this data would instantly notify the front desk via:\n• 📧 Email to the practice\n• 📱 SMS to the team\n• 📊 CRM entry (GoHighLevel / HubSpot)`,
            'ai'
          );
        }, 4000);

        return true;
      }

      default:
        return false;
    }
  };

  const handleSend = (messageText) => {
    const text = (messageText || inputValue).trim();
    if (!text) return;

    addMessage(text, 'user');
    setInputValue('');
    setShowQuickReplies(false);

    // If in lead collection flow, handle it
    if (leadFlow !== LEAD_FLOW.IDLE && leadFlow !== LEAD_FLOW.COMPLETE) {
      processLeadFlow(text);
      return;
    }

    // Check if user wants to book
    if (shouldStartLeadFlow(text)) {
      setLeadFlow(LEAD_FLOW.COLLECTING_NAME);
      simulateAIResponse(LEAD_PROMPTS[LEAD_FLOW.COLLECTING_NAME], 900);
      return;
    }

    // Get AI response from knowledge base
    const aiReply = getAIResponse(text);
    simulateAIResponse(aiReply, 1000 + Math.random() * 600);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Main chat window */}
      <div
        className={`bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden transition-all duration-300 ${
          isMinimized ? 'h-16' : 'h-[560px]'
        } w-[360px] sm:w-[380px]`}
        style={{ maxHeight: 'calc(100vh - 120px)' }}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-5 py-4 flex items-center gap-3 flex-shrink-0">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-md">
              <Sparkles size={18} className="text-white" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-slate-900 online-pulse" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white font-semibold text-sm truncate">Aria — AI Receptionist</p>
            <p className="text-green-400 text-xs font-medium">● Online · Dr. Perrone DDS</p>
          </div>
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="text-white/50 hover:text-white transition-colors p-1"
            aria-label="Minimize"
          >
            <Minimize2 size={16} />
          </button>
          <button
            onClick={onClose}
            className="text-white/50 hover:text-white transition-colors p-1"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        {!isMinimized && (
          <>
            {/* Demo notice */}
            <div className="bg-blue-50 border-b border-blue-100 px-4 py-2 flex-shrink-0">
              <p className="text-xs text-blue-600 text-center">
                🔵 Demo mode — Live version connects with SMS, email & CRM
              </p>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 chat-scroll bg-gray-50/50">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              {isTyping && <TypingIndicator />}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick replies */}
            {showQuickReplies && leadFlow === LEAD_FLOW.IDLE && (
              <div className="px-4 py-2 flex flex-wrap gap-2 bg-white border-t border-gray-100 flex-shrink-0">
                {QUICK_REPLIES.map((reply) => (
                  <button
                    key={reply}
                    onClick={() => handleSend(reply)}
                    className="text-xs bg-cream-100 border border-cream-200 text-gray-700 rounded-full px-3 py-1.5 hover:bg-yellow-50 hover:border-yellow-300 hover:text-yellow-700 transition-all duration-200"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-4 bg-white border-t border-gray-100 flex-shrink-0">
              <div className="flex gap-2 items-end">
                <textarea
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type your message…"
                  rows={1}
                  className="flex-1 resize-none rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-yellow-400 focus:bg-white transition-all duration-200 max-h-24 overflow-y-auto"
                  style={{ lineHeight: '1.4' }}
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!inputValue.trim()}
                  className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-yellow-600 text-white rounded-full flex items-center justify-center hover:from-yellow-400 hover:to-yellow-500 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0 shadow-md"
                  aria-label="Send"
                >
                  <Send size={16} />
                </button>
              </div>
              <p className="text-center text-xs text-gray-400 mt-2">
                Powered by AI · {PRACTICE_INFO.phone}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// Floating trigger button (shown when chat is closed)
export function ChatTrigger({ onClick, hasUnread }) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 group"
      aria-label="Open chat"
    >
      <MessageCircle size={26} className="group-hover:scale-110 transition-transform" />
      {hasUnread && (
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold border-2 border-white">
          1
        </span>
      )}
    </button>
  );
}
