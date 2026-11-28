import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicInfo';

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const sendWhatsApp = (msg) => {
    const text = encodeURIComponent(msg || CLINIC_INFO.whatsappMessage);
    const url = `https://wa.me/${CLINIC_INFO.whatsappNumber.replace(/[^0-9]/g, '')}?text=${text}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Quick Chat Popup Card */}
      {isOpen && (
        <div className="mb-3 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="bg-[#075E54] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold">
                SC
              </div>
              <div>
                <h4 className="font-heading font-semibold text-sm">SmileCare Concierge</h4>
                <div className="flex items-center gap-1.5 text-[11px] text-green-200">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span>Typically replies in minutes</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white p-1 rounded-lg"
              aria-label="Close WhatsApp chat popup"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-4 bg-[#ECE5DD] space-y-3 max-h-60 overflow-y-auto text-xs">
            <div className="bg-white p-3 rounded-xl rounded-tl-none shadow-xs text-navy max-w-[85%]">
              Hello! 👋 Welcome to SmileCare Dental Studio. How can we help you achieve your dream smile today?
            </div>
            <div className="bg-white/90 p-2.5 rounded-xl shadow-xs text-[11px] text-slate-600 flex flex-col gap-1.5">
              <span>Quick inquiries:</span>
              <button
                onClick={() => sendWhatsApp("Hi! I'd like to book an appointment.")}
                className="text-left px-2 py-1 bg-secondary rounded text-primary hover:bg-secondary-dark font-medium"
              >
                📅 Book an Appointment
              </button>
              <button
                onClick={() => sendWhatsApp("Hello, what is the cost of dental implants?")}
                className="text-left px-2 py-1 bg-secondary rounded text-primary hover:bg-secondary-dark font-medium"
              >
                💎 Ask about Dental Implants
              </button>
              <button
                onClick={() => sendWhatsApp("I have a dental emergency, can you help?")}
                className="text-left px-2 py-1 bg-red-50 rounded text-red-600 hover:bg-red-100 font-medium"
              >
                🚨 Dental Emergency Inquiry
              </button>
            </div>
          </div>

          {/* Input field */}
          <div className="p-2.5 bg-white border-t border-slate-100 flex items-center gap-2">
            <input
              type="text"
              placeholder="Type your message..."
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendWhatsApp(customMsg)}
              className="flex-1 text-xs px-3 py-2 border border-slate-200 rounded-full focus:outline-none focus:border-green-600"
            />
            <button
              onClick={() => sendWhatsApp(customMsg)}
              className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center hover:bg-[#1EBE5D] transition-colors"
              aria-label="Send WhatsApp message"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Floating WhatsApp Bubble */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-white px-4 py-3 rounded-full shadow-lg hover:shadow-xl active:scale-95 transition-all duration-300"
        aria-label="Chat with us on WhatsApp"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
        </span>
        <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
        <span className="text-xs font-bold hidden sm:inline tracking-wide">
          WhatsApp Chat
        </span>
      </button>
    </div>
  );
}
