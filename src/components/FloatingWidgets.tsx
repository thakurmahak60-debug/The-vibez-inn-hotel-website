import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, Phone, ArrowUp, CalendarDays, X, Clock, Sparkles, Send, Bot } from "lucide-react";
import AiChatWidget from "./AiChatWidget";

interface FloatingWidgetsProps {
  onOpenBooking: (type?: "room" | "table" | "banquet") => void;
}

export default function FloatingWidgets({ onOpenBooking }: FloatingWidgetsProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isWhatsappOpen, setIsWhatsappOpen] = useState(false);
  const [isAiChatOpen, setIsAiChatOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Calculate Scroll Progress
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(window.scrollY / totalScroll);
      }

      // Toggle Back to Top Button
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getWhatsappLink = (message: string) => {
    const encoded = encodeURIComponent(message);
    return `https://wa.me/917089241199?text=${encoded}`;
  };

  const chatChannels = [
    {
      title: "Rooms & Stay Bookings",
      description: "Book luxury suites, family stays or check availability.",
      icon: "🏨",
      msg: "Hello! I am planning a stay at Hotel The Vibez Inn and would like to check room availability, luxury suite packages, and standard room rates. Please assist me."
    },
    {
      title: "Kaidikhana Table Reservation",
      description: "Reserve tables or order clay-tandoor appetizers.",
      icon: "🍽️",
      msg: "Hello! I would like to reserve a dining table at Kaidikhana Restaurant / Rooftop Garden Pub for a dining experience. Please let me know the availability."
    },
    {
      title: "Banquets & Celebrations",
      description: "Inquire about birthday decoration, events, and parties.",
      icon: "🎉",
      msg: "Hello! I am planning to host a celebration event / banquet gathering at your premium hotel in Jabalpur. I would like to know about package deals and decoration plans."
    }
  ];

  return (
    <>
      {/* 1. Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 z-50 bg-[#1C1C1C]/10 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#C8A96A] via-[#E2D1B2] to-[#C8A96A] transition-all duration-75"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* 2. AI Concierge Chatbot Widget */}
      <AiChatWidget
        isOpen={isAiChatOpen}
        onClose={() => setIsAiChatOpen(false)}
        onOpenBooking={(type) => {
          setIsAiChatOpen(false);
          onOpenBooking(type);
        }}
      />

      {/* 3. Interactive WhatsApp Support Portal */}
      <AnimatePresence>
        {isWhatsappOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 w-[350px] max-w-[calc(100vw-2rem)] rounded-2xl bg-[#1C1C1C] border border-[#C8A96A]/20 shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header: Forest Green & Gold Branding */}
            <div className="bg-[#06231C] p-5 text-left border-b border-[#C8A96A]/10 relative">
              <button
                onClick={() => setIsWhatsappOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-black/20 text-gray-300 hover:text-white hover:bg-black/40 transition-colors cursor-pointer"
                title="Close chat"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-[#C8A96A]/10 border border-[#C8A96A]/40 flex items-center justify-center text-white relative">
                  <span className="text-xl font-serif text-[#C8A96A]">V</span>
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-green-500 rounded-full border-2 border-[#06231C]" />
                </div>
                <div className="flex flex-col">
                  <h4 className="text-sm font-serif font-bold text-white tracking-wide">
                    The Vibez Inn Support
                  </h4>
                  <div className="flex items-center gap-1 text-gray-300 text-[10px] font-mono mt-0.5">
                    <Clock className="h-3 w-3 text-green-400" />
                    <span>Typically replies in under 5 mins</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Greeting Bubble */}
            <div className="p-4 bg-black/20 text-left border-b border-white/5">
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-xs text-gray-300 leading-relaxed font-light">
                <div className="flex items-center gap-1.5 mb-1 text-[#C8A96A] font-medium font-serif">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Namaste & Welcome!</span>
                </div>
                How can we make your visit to Jabalpur spectacular today? Select a department below to start chatting on WhatsApp:
              </div>
            </div>

            {/* Channels List */}
            <div className="p-4 space-y-2 max-h-[300px] overflow-y-auto">
              {chatChannels.map((chan, idx) => (
                <a
                  key={idx}
                  href={getWhatsappLink(chan.msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 p-3 rounded-xl border border-white/5 bg-[#2D2D2D]/30 hover:bg-[#C8A96A]/5 hover:border-[#C8A96A]/30 transition-all text-left group"
                >
                  <span className="text-lg p-1 rounded bg-white/5 leading-none">{chan.icon}</span>
                  <div className="flex-1 space-y-0.5">
                    <h5 className="text-xs font-serif font-bold text-white group-hover:text-[#C8A96A] transition-colors">
                      {chan.title}
                    </h5>
                    <p className="text-[10px] text-gray-400 font-light leading-snug">
                      {chan.description}
                    </p>
                  </div>
                  <Send className="h-3 w-3 text-gray-500 group-hover:text-[#C8A96A] group-hover:translate-x-0.5 transition-all mt-1 flex-shrink-0" />
                </a>
              ))}
            </div>

            {/* Footer */}
            <div className="bg-black/45 p-3 text-center border-t border-white/5 flex items-center justify-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[9px] font-mono tracking-wider text-gray-400 uppercase font-medium">
                Official WhatsApp Guest Service
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. Floating Action Controls Corner */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3">
        {/* Back to Top */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 10 }}
              onClick={scrollToTop}
              id="back-to-top-btn"
              className="p-3.5 rounded-full bg-[#1C1C1C] border border-[#C8A96A]/30 text-[#C8A96A] hover:bg-[#C8A96A] hover:text-[#1C1C1C] transition-luxury shadow-xl hover:scale-105 active:scale-95 cursor-pointer"
              title="Back to Top"
            >
              <ArrowUp className="h-5 w-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* AI Concierge Chatbot Button */}
        <button
          onClick={() => {
            setIsAiChatOpen(!isAiChatOpen);
            if (isWhatsappOpen) setIsWhatsappOpen(false);
          }}
          id="floating-ai-chat-btn"
          className="p-3.5 rounded-full bg-gradient-to-r from-[#1C1C1C] to-[#2D2A24] text-[#C8A96A] border border-[#C8A96A]/40 transition-luxury shadow-xl hover:scale-110 active:scale-95 flex items-center justify-center cursor-pointer hover:shadow-[#C8A96A]/20 relative group"
          title="Ask AI Concierge"
        >
          {isAiChatOpen ? (
            <X className="h-5 w-5 text-white" />
          ) : (
            <>
              <Bot className="h-5 w-5 text-[#C8A96A]" />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C8A96A] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#C8A96A]"></span>
              </span>
            </>
          )}
        </button>

        {/* WhatsApp Button */}
        <button
          onClick={() => {
            setIsWhatsappOpen(!isWhatsappOpen);
            if (isAiChatOpen) setIsAiChatOpen(false);
          }}
          id="floating-whatsapp-btn"
          className="p-3.5 rounded-full bg-[#25D366] text-white transition-luxury shadow-xl hover:scale-110 active:scale-95 flex items-center justify-center cursor-pointer hover:shadow-[#25D366]/20 relative group"
          title="Chat with Reservations"
        >
          {isWhatsappOpen ? (
            <X className="h-5 w-5 text-white" />
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 fill-current text-white"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.454 5.709 1.455h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          )}
        </button>

        {/* Call Now Button */}
        <a
          href="tel:+917089241199"
          id="floating-call-btn"
          className="p-3.5 rounded-full bg-[#C8A96A] text-[#1C1C1C] transition-luxury shadow-xl hover:scale-110 active:scale-95 flex items-center justify-center cursor-pointer hover:shadow-[#C8A96A]/20"
          title="Call Reservations"
        >
          <Phone className="h-5 w-5 fill-current" />
        </a>
      </div>

      {/* 4. Sticky Bottom Booking CTA on Mobile/Tablets */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 p-3 bg-[#1C1C1C]/90 backdrop-blur-md border-t border-[#C8A96A]/25 flex items-center justify-between">
        <div className="flex flex-col text-left pl-2">
          <span className="text-[10px] uppercase font-bold text-[#C8A96A] tracking-wider">Hotel The Vibez Inn</span>
          <span className="text-xs text-[#FAF8F4]/80">Stay. Dine. Celebrate.</span>
        </div>
        <button
          onClick={onOpenBooking}
          id="mobile-sticky-book-btn"
          className="flex items-center gap-2 bg-[#C8A96A] hover:bg-[#A5874E] text-[#1C1C1C] font-semibold text-xs uppercase tracking-wider py-2.5 px-5 rounded-lg transition-all"
        >
          <CalendarDays className="h-4 w-4" />
          <span>Book Stay / Table</span>
        </button>
      </div>
    </>
  );
}
