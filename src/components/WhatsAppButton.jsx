// src/components/WhatsAppButton.jsx
import { useState } from 'react';
import { X, MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {showTooltip && (
        <div className="bg-white border border-primary-100 shadow-xl rounded-sm p-3 max-w-[200px] relative animate-fade-up">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute -top-2 -right-2 w-5 h-5 bg-primary-900 text-white rounded-full flex items-center justify-center"
          >
            <X size={10} />
          </button>
          <p className="font-sans text-xs text-primary-900 leading-relaxed italic">
            💬 Chat with us on WhatsApp for instant booking!
          </p>
        </div>
      )}
      <a
        href="https://wa.me/919876543210?text=Hi%20Eminence!%20I'd%20like%20to%20book%20an%20appointment."
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={26} fill="white" />
      </a>
    </div>
  );
}
