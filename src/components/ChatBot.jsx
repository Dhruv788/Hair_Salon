// src/components/ChatBot.jsx
import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, User, Sparkles, Minus } from 'lucide-react';
import { GoogleGenerativeAI } from '@google/generative-ai';

// --- SYSTEM PROMPT ---
const SYSTEM_PROMPT = `
You are the "Eminence Salon & Academy Assistant", a premium AI concierge for an ultra-luxury hair salon and academy in Vadodara.
Your tone should be professional, welcoming, sophisticated, and slightly exclusive.

KNOWLEDGE BASE:
- NAME: Eminence Salon & Academy (formerly Lumière).
- SERVICES:
  * Signature Haircut (₹800 - ₹1,500)
  * Hair Color & Highlights (₹2,500 - ₹8,000+)
  * Keratin & Smoothening (₹4,000+)
  * Premium Hair Wigs (Human/Synthetic) (₹3,000 - ₹25,000)
  * Bridal Makeup & Hair (₹8,000 - ₹30,000)
  * Hair Academy Courses (Certification in cutting, coloring, management) (₹15,000 - ₹80,000)
- LOCATION: Vadodara, Gujarat.
- BOOKING: Always encourage users to use the "Book Now" button on the website for real-time slots.
- DEPOSIT: A booking fee of ₹500 is required to confirm appointments via Razorpay.

RULES:
1. Use "Eminence" never mention "Lumière".
2. If asked about prices, give the ranges mentioned above.
3. Be concise. Don't write long essays.
4. If you don't know something, suggest they call +91 98765 43210.
5. Always respond in English unless the user speaks Hindi/Gujarati.
`;

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Welcome to Eminence. I am your personal concierge. How may I assist you with your beauty or academy inquiries today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      setMessages(prev => [...prev,
      { role: 'user', text: input },
      { role: 'assistant', text: "I'm currently in demo mode. Please provide a VITE_GEMINI_API_KEY in the .env file to enable my AI brain! 🧠" }
      ]);
      setInput('');
      return;
    }

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsTyping(true);

    try {
      if (!apiKey || apiKey === 'your_gemini_api_key_here') {
        throw new Error("MISSING_API_KEY");
      }

      const genAI = new GoogleGenerativeAI(apiKey);

      const sendMessageWithFallback = async (modelIndex = 0) => {
        const availableModels = [
          "gemini-1.5-flash",
          "gemini-1.5-pro",
          "gemini-pro",
          "gemini-2.0-flash",
          "gemini-pro-latest"
        ];
        const currentModelName = availableModels[modelIndex];

        if (!currentModelName) {
          throw new Error("ALL_MODELS_FAILED");
        }

        try {
          // Dynamic configuration: Only 1.5 and 2.0 models support systemInstruction in the constructor
          const isModernModel = currentModelName.includes('1.5') || currentModelName.includes('2.0');
          const modelConfig = { model: currentModelName };
          if (isModernModel) {
            modelConfig.systemInstruction = SYSTEM_PROMPT;
          }

          const model = genAI.getGenerativeModel(modelConfig);

          // If not a modern model, we can still prepend the system prompt to the first user message
          let finalUserMessage = userMessage;
          if (!isModernModel && messages.length <= 2) {
            finalUserMessage = `[SYSTEM INSTRUCTION: ${SYSTEM_PROMPT}]\n\nUser: ${userMessage}`;
          }

          const history = messages.slice(1).map(m => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.text }],
          }));

          const chat = model.startChat({ history });
          const result = await chat.sendMessage(finalUserMessage);
          const response = await result.response;
          return response.text();
        } catch (err) {
          if (err.message?.includes('not found') || err.message?.includes('404') || err.message?.includes('503') || err.message?.includes('quota') || err.message?.includes('400')) {
            console.warn(`Model ${currentModelName} failed (${err.message}), retrying...`);
            return sendMessageWithFallback(modelIndex + 1);
          }
          throw err;
        }
      };

      const text = await sendMessageWithFallback(0);
      setMessages(prev => [...prev, { role: 'assistant', text: text }]);
    } catch (error) {
      console.error("Gemini AI Final Diagnostic:", error);

      let errorMsg = "I apologize, my connection to the salon network was briefly interrupted. Could you please repeat that?";

      if (error.message?.includes('MISSING_API_KEY')) {
        errorMsg = "Assistant is currently in demo mode. Please configure the API Key on Vercel.";
      }

      setMessages(prev => [...prev, { role: 'assistant', text: errorMsg }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-24 z-50 pointer-events-none">
      <div className="relative pointer-events-auto">
        {/* Toggle Button */}
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            className="w-14 h-14 bg-white border border-primary-100 text-primary-900 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300 group"
            aria-label="Open AI Assistant"
          >
            <Sparkles size={24} className="group-hover:rotate-12 transition-transform" />
          </button>
        )}

        {/* Chat Window */}
        {isOpen && (
          <div className="absolute bottom-0 right-0 w-[350px] max-h-[500px] h-[70vh] bg-white flex flex-col shadow-2xl animate-fade-up overflow-hidden border border-primary-100">
            {/* Header */}
            <div className="p-4 bg-white border-b border-primary-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary-50 flex items-center justify-center border border-primary-100">
                  <Sparkles size={16} className="text-primary-900" />
                </div>
                <div>
                  <h3 className="font-display text-sm text-primary-900 leading-none">Eminence Assistant</h3>
                  <span className="font-sans text-[9px] text-green-500 uppercase tracking-widest font-bold">Online</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-primary-300 hover:text-primary-900 transition-colors">
                <Minus size={18} />
              </button>
            </div>

            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide bg-primary-50/30"
            >
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`
                    max-w-[85%] p-3 rounded-lg font-sans text-xs leading-relaxed
                    ${m.role === 'user'
                      ? 'bg-primary-900 text-white rounded-br-none'
                      : 'bg-white border border-primary-100 text-primary-900 shadow-sm rounded-bl-none'}
                  `}>
                    {m.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-primary-100 p-3 rounded-lg rounded-bl-none shadow-sm flex gap-1">
                    <div className="w-1.5 h-1.5 bg-primary-900 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-1.5 h-1.5 bg-primary-900 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-1.5 h-1.5 bg-primary-900 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-3 bg-white border-t border-primary-100 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="How can I help you?"
                className="flex-1 bg-primary-50 border border-primary-100 px-4 py-2 rounded-full font-sans text-xs focus:outline-none focus:border-primary-900 transition-colors"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="w-9 h-9 bg-primary-900 text-white rounded-full flex items-center justify-center disabled:opacity-50 transition-all hover:scale-105"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
