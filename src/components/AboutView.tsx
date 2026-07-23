import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Quote, ShieldCheck, Heart, Users, Sparkles, Award, 
  MapPin, CheckCircle, CalendarDays, ArrowRight, ChevronDown,
  HelpCircle, Clock, Car, Utensils, CreditCard, Search, PhoneCall
} from "lucide-react";
import { TEAM } from "../data/hotelData";

interface AboutViewProps {
  onOpenBooking: (type: "room" | "table" | "banquet") => void;
  onImageClick: (url: string, caption: string) => void;
}

export const TIMELINE_EVENTS = [
  { year: "2023", title: "Inception & Design", desc: "Crafting the foundation for a premium, multi-service boutique property near Tilhari on Ring Road." },
  { year: "2024", title: "Soft Launch", desc: "Opened our doors with 12 premium climate-controlled suites, receiving 5-star reviews for extreme hygiene." },
  { year: "2025", title: "The Gastronomy Boom", desc: "Launched Kaidikhana Restaurant and Rooftop, becoming a top-rated dining hotspot in Jabalpur." },
  { year: "2026", title: "The Celebrations Hub", desc: "Upgraded our grand air-conditioned banquet hall and garden lawns, hosting over 200 memorable events." }
];

export const CORE_VALUES = [
  { id: "val-1", title: "Meticulous Hygiene", desc: "Strict sanitation protocols across our kitchen, guest bedrooms, linens, and dining spaces.", icon: ShieldCheck },
  { id: "val-2", title: "Bespoke Comfort", desc: "From customized swan-folded towel gestures to soundproof wooden flooring, peace is key.", icon: Heart },
  { id: "val-3", title: "Professional Warmth", desc: "Delivering fast, highly personalized services with standard, humble, local hospitality.", icon: Users },
  { id: "val-4", title: "Safe Sanctum", desc: "A proudly women-owned business offering absolute security for families, corporate professionals, and travelers.", icon: Award }
];

export const FAQ_DATA = [
  {
    id: "faq-1",
    category: "stay",
    question: "What are the standard check-in and check-out times?",
    answer: "Standard check-in begins at 12:00 PM (Noon), and check-out is until 11:00 AM. Early check-in or late check-out options are available upon request, subject to room availability.",
    icon: Clock,
  },
  {
    id: "faq-2",
    category: "stay",
    question: "Is on-site parking available for guests & restaurant visitors?",
    answer: "Yes! We provide complimentary, secure on-site parking with 24/7 CCTV surveillance and valet assistance for both hotel stay guests and Kaidikhana restaurant visitors.",
    icon: Car,
  },
  {
    id: "faq-3",
    category: "policies",
    question: "What is the pet policy at Hotel The Vibez Inn?",
    answer: "To ensure absolute cleanliness and allergen-free rooms for all guests, pets are generally not permitted inside guest suites or indoor dining areas. Registered assistance dogs are accommodated with prior notification.",
    icon: ShieldCheck,
  },
  {
    id: "faq-4",
    category: "dining",
    question: "What are the operating hours for Kaidikhana Restaurant?",
    answer: "Kaidikhana Restaurant serves authentic Mughlai, Tandoori, and Multi-Cuisine delicacies daily from 11:00 AM to 11:00 PM. In-room dining is also available for stay guests throughout operational hours.",
    icon: Utensils,
  },
  {
    id: "faq-5",
    category: "policies",
    question: "Is the property couple-friendly and safe for solo women travelers?",
    answer: "Yes, proudly! As a women-owned business, guest security and respect are paramount. Unmarried couples with valid government ID (Aadhaar, Driving License, Passport, Voter ID) and solo travelers are warmly welcomed.",
    icon: ShieldCheck,
  },
  {
    id: "faq-6",
    category: "events",
    question: "How can I reserve the AC Banquet Hall or Garden Lawn for private events?",
    answer: "You can submit an online enquiry via our website reservation tool or contact our event desk directly at +91 94251 51000. We offer custom stage setups, catering packages, and balloon decor for birthdays, weddings, and anniversaries.",
    icon: Sparkles,
  },
  {
    id: "faq-7",
    category: "stay",
    question: "What is your reservation cancellation and modification policy?",
    answer: "Direct room reservations can be cancelled or rescheduled free of charge up to 24 hours prior to your scheduled check-in date. For banquet hall and group bookings, tailored event terms apply.",
    icon: CreditCard,
  },
  {
    id: "faq-8",
    category: "stay",
    question: "How far is the hotel from Jabalpur Railway Station and Bhedaghat?",
    answer: "We are situated on Ring Road near Tilhari. Jabalpur Railway Station (JBP) is approximately 15–20 minutes drive (~8 km), and the famous Bhedaghat Marble Rocks & Dhuandhar Waterfalls are about 30 minutes away.",
    icon: MapPin,
  },
];

export default function AboutView({ onOpenBooking, onImageClick }: AboutViewProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>("faq-1");
  const [faqCategory, setFaqCategory] = useState<string>("all");
  const [faqSearchQuery, setFaqSearchQuery] = useState<string>("");

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  const filteredFaqs = FAQ_DATA.filter((item) => {
    const matchesCategory = faqCategory === "all" || item.category === faqCategory;
    const matchesSearch = 
      item.question.toLowerCase().includes(faqSearchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(faqSearchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full bg-[#FAF8F4] text-[#333333] pt-24 pb-20 selection:bg-[#C8A96A] selection:text-[#1C1C1C]">
      
      {/* 1. Header Banner */}
      <section className="relative py-24 text-center bg-black text-white overflow-hidden border-b border-[#C8A96A]/20">
        {/* Banner Section Photo */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1600"
            alt="Hotel The Vibez Inn premium interior"
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/60 z-10" />
        </div>
        <div className="relative z-20 max-w-4xl mx-auto px-4 space-y-4">
          <span className="text-xs font-semibold tracking-[0.3em] text-[#C8A96A] uppercase block">
            The Heritage & Vision
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif tracking-tight leading-tight">
            Our Story & Philosophy
          </h1>
          <p className="text-xs sm:text-sm text-gray-300 font-light max-w-lg mx-auto leading-relaxed">
            Discover the dedication, safety culture, and women-led craftsmanship that make Hotel The Vibez Inn Jabalpur's premier boutique sanctuary.
          </p>
        </div>
      </section>

      {/* 2. Our Story Segment (Two column with premium styling) */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Story Text */}
            <div className="space-y-8 text-left">
              <div className="space-y-3">
                <span className="text-xs font-semibold tracking-widest text-[#C8A96A] uppercase block">Origins</span>
                <h2 className="text-3xl sm:text-4xl font-serif tracking-tight">Handcrafted Hospitality</h2>
              </div>
              <div className="space-y-5 text-sm sm:text-base text-gray-600 font-light leading-relaxed">
                <p>
                  Hotel The Vibez Inn was born from a simple yet profound vision: to establish an elite sanctuary in Jabalpur where families can relax, gourmet food lovers can dine safely, and individuals can celebrate life's most precious moments—all under one unified roof.
                </p>
                <p>
                  As a proudly <strong>women-owned business</strong> managed by Mrs. Mahak Thakur, we identified a critical requirement in Tilhari's hospitality landscape. Standard accommodations often lacked warmth and meticulous attention to cleanliness. We set out to change that by designing custom rooms, hiring traditional culinary chefs, and training our staff with an unyielding commitment to fast, humble service.
                </p>
                <p>
                  Our location besides Kaidikhana on Ring Road offers a peaceful respite from highway noise while remaining minutes away from central hubs and nearby natural landmarks like the marble canyon of Bhedaghat.
                </p>
              </div>

              {/* Quote Block */}
              <div className="border-l-4 border-[#C8A96A] pl-4 py-1.5 italic text-gray-700 font-light">
                "Our metric of success is not in occupancy spreadsheets, but in the peaceful sighs of comfort our guests make when they step into our clean, wood-panelled rooms." <br />
                <span className="text-xs font-bold font-sans uppercase tracking-widest text-[#C8A96A] not-italic block mt-2">— Mrs. Mahak Thakur, Founder</span>
              </div>
            </div>

            {/* Breathtaking image collage */}
            <div className="relative h-[520px] rounded-2xl overflow-hidden shadow-2xl border border-black/5 group cursor-pointer" onClick={() => onImageClick("https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1200", "Spacious Executive Suite bedroom details")}>
              <img
                src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1000"
                alt="Executive Suite with wooden flooring"
                className="w-full h-full object-cover group-hover:scale-102 transition-luxury duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 text-left">
                <span className="text-[10px] font-mono tracking-widest text-[#C8A96A] uppercase block">Boutique Stays</span>
                <h4 className="text-lg font-serif font-medium text-white">Sophistication In Every Fiber</h4>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Mission, Vision, and Values Section */}
      <section className="py-20 bg-[#1C1C1C] text-white border-y border-[#C8A96A]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left pb-16 border-b border-white/5">
            <div className="space-y-4">
              <span className="text-xs font-semibold tracking-widest text-[#C8A96A] uppercase block">Our Purpose</span>
              <h3 className="text-2xl font-serif text-white">The Mission</h3>
              <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                To elevate Jabalpur's local tourism and family dining sectors by providing highly sanitary, elite, and approachably-priced boutique hotel stays and banquet services backed by absolute professional hospitality.
              </p>
            </div>
            <div className="space-y-4">
              <span className="text-xs font-semibold tracking-widest text-[#C8A96A] uppercase block">Our Horizon</span>
              <h3 className="text-2xl font-serif text-white">The Vision</h3>
              <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                To be recognized as Madhya Pradesh's leading boutique hospitality brand, celebrated for our women-led management excellence, clean tandoori gastronomy, and premium event curation.
              </p>
            </div>
          </div>

          <div className="pt-16">
            <div className="text-center space-y-4 mb-12">
              <span className="text-xs font-semibold tracking-widest text-[#C8A96A] uppercase block">Core Ideals</span>
              <h3 className="text-2xl font-serif text-white">Our Values</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {CORE_VALUES.map((val) => (
                <div key={val.id} className="p-6 rounded-xl bg-[#2D2D2D]/30 border border-white/5 text-left space-y-4">
                  <div className="h-10 w-10 rounded-lg bg-[#C8A96A]/10 flex items-center justify-center text-[#C8A96A]">
                    <val.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white tracking-wide">{val.title}</h4>
                    <p className="text-xs text-gray-400 mt-1.5 font-light leading-relaxed">{val.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Timeline Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-semibold tracking-widest text-[#C8A96A] uppercase block">Growth</span>
            <h2 className="text-3xl sm:text-4xl font-serif">Milestones of Progress</h2>
            <p className="text-xs sm:text-sm text-gray-500 font-light">
              How Hotel The Vibez Inn grew from a visionary blueprint into a luxury boutique destination.
            </p>
          </div>

          {/* Timeline Grid */}
          <div className="relative max-w-4xl mx-auto">
            {/* Center line for desktop */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-gray-200 -translate-x-1/2 z-0" />

            <div className="space-y-12">
              {TIMELINE_EVENTS.map((event, idx) => (
                <div key={event.year} className={`relative flex flex-col md:flex-row items-start ${idx % 2 === 0 ? "" : "md:flex-row-reverse"}`}>
                  
                  {/* Timeline bullet */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-[#C8A96A] -translate-x-1/2 z-10 top-1 border-4 border-white shadow" />

                  {/* Empty block for layout offset on desktop */}
                  <div className="hidden md:block w-1/2" />

                  {/* Content block */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8 text-left space-y-2">
                    <span className="text-xl font-bold font-serif text-[#C8A96A] block">{event.year}</span>
                    <h3 className="text-base font-semibold text-gray-800">{event.title}</h3>
                    <p className="text-xs text-gray-500 font-light leading-relaxed">{event.desc}</p>
                  </div>

                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Meet Our Team Section */}
      <section className="py-24 bg-[#1C1C1C] text-white border-t border-[#C8A96A]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-semibold tracking-widest text-[#C8A96A] uppercase block">Craftsmen</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-white">Our Dedicated Leaders</h2>
            <p className="text-xs sm:text-sm text-gray-400 font-light">
              Meet the minds ensuring safety, taste, and hospitality standards are preserved daily.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {TEAM.map((member) => (
              <div key={member.name} className="group p-6 rounded-2xl bg-[#2D2D2D]/30 border border-white/5 flex flex-col items-center text-center space-y-4 hover:border-[#C8A96A]/30 transition-luxury">
                <div className="h-44 w-44 rounded-full overflow-hidden border-2 border-[#C8A96A]/20 group-hover:border-[#C8A96A] transition-all bg-gray-800">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg font-serif font-medium text-white">{member.name}</h4>
                  <span className="text-xs font-semibold tracking-wider uppercase text-[#C8A96A]">{member.role}</span>
                </div>
                <p className="text-xs text-gray-400 font-light max-w-[220px]">
                  Delivering meticulous attention to detail to make your experience at Hotel The Vibez Inn flawless.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Frequently Asked Questions (FAQs) Section */}
      <section className="py-24 bg-[#FAF8F4] text-[#333333] border-t border-black/5" id="faqs-section">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
          
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#C8A96A]/10 border border-[#C8A96A]/20 rounded-full text-[#C8A96A] text-xs font-semibold tracking-widest uppercase">
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Guest Knowledge Base</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#1C1C1C]">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
              Find instant answers to common guest inquiries regarding check-in times, free parking, pet policies, dining, and event reservations.
            </p>
          </div>

          {/* Search & Category Filter Controls */}
          <div className="space-y-6">
            {/* Search Input */}
            <div className="relative max-w-lg mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Search FAQs (e.g., parking, check-in, pet policy, couples)..."
                value={faqSearchQuery}
                onChange={(e) => setFaqSearchQuery(e.target.value)}
                id="faq-search-input"
                className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-xs sm:text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#C8A96A] focus:ring-1 focus:ring-[#C8A96A] transition-all shadow-sm"
              />
              {faqSearchQuery && (
                <button
                  onClick={() => setFaqSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
              {[
                { id: "all", label: "All Questions" },
                { id: "stay", label: "Room Stays" },
                { id: "dining", label: "Dining & Kaidikhana" },
                { id: "policies", label: "Policies & Safety" },
                { id: "events", label: "Events & Banquets" },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setFaqCategory(cat.id)}
                  id={`faq-cat-btn-${cat.id}`}
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider transition-luxury cursor-pointer ${
                    faqCategory === cat.id
                      ? "bg-[#1C1C1C] text-white shadow-md"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-[#C8A96A] hover:text-[#1C1C1C]"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Accordion List */}
          <div className="space-y-4 max-w-4xl mx-auto">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                const IconComponent = faq.icon;
                return (
                  <div
                    key={faq.id}
                    id={faq.id}
                    className={`rounded-2xl border transition-luxury overflow-hidden ${
                      isOpen
                        ? "bg-white border-[#C8A96A] shadow-lg ring-1 ring-[#C8A96A]/20"
                        : "bg-white/80 border-gray-200 hover:border-gray-300 hover:bg-white"
                    }`}
                  >
                    {/* Question Header Button */}
                    <button
                      onClick={() => toggleFaq(faq.id)}
                      id={`faq-toggle-btn-${faq.id}`}
                      className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 transition-luxury ${
                            isOpen
                              ? "bg-[#C8A96A] text-white shadow-sm"
                              : "bg-[#FAF8F4] text-[#C8A96A] border border-[#C8A96A]/20"
                          }`}
                        >
                          <IconComponent className="h-5 w-5" />
                        </div>
                        <h3 className="text-sm sm:text-base font-serif font-medium text-[#1C1C1C] leading-snug">
                          {faq.question}
                        </h3>
                      </div>
                      <div
                        className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180 bg-[#1C1C1C] text-white" : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </div>
                    </button>

                    {/* Expandable Answer Area */}
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                          <div className="px-5 pb-6 sm:px-6 sm:pb-6 pt-0 border-t border-gray-100 mt-1">
                            <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed pt-4">
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-300 space-y-3">
                <HelpCircle className="h-10 w-10 text-gray-300 mx-auto" />
                <p className="text-sm text-gray-600 font-medium">No matching questions found</p>
                <p className="text-xs text-gray-400">Try searching with different terms or selecting 'All Questions'.</p>
                <button
                  onClick={() => {
                    setFaqSearchQuery("");
                    setFaqCategory("all");
                  }}
                  className="px-4 py-2 bg-[#1C1C1C] text-white text-xs font-semibold rounded-lg hover:bg-[#C8A96A] hover:text-[#1C1C1C] transition-luxury cursor-pointer"
                >
                  Reset FAQ Filter
                </button>
              </div>
            )}
          </div>

          {/* Quick Contact Prompt Footer */}
          <div className="max-w-3xl mx-auto bg-gradient-to-r from-[#1C1C1C] to-[#2D2D2D] text-white p-6 sm:p-8 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl border border-[#C8A96A]/20">
            <div className="space-y-1 text-center sm:text-left">
              <h4 className="text-sm sm:text-base font-serif font-medium text-white flex items-center justify-center sm:justify-start gap-2">
                <PhoneCall className="h-4 w-4 text-[#C8A96A]" />
                Still have an unaddressed question?
              </h4>
              <p className="text-xs text-gray-300 font-light">
                Our front desk team is available 24 hours a day to assist you personally.
              </p>
            </div>
            <a
              href="tel:+919425151000"
              id="faq-call-support-btn"
              className="px-6 py-3 bg-[#C8A96A] hover:bg-white text-[#1C1C1C] font-semibold text-xs tracking-widest uppercase rounded-xl transition-luxury shrink-0 shadow active:scale-95 text-center cursor-pointer"
            >
              Call +91 94251 51000
            </a>
          </div>

        </div>
      </section>

      {/* 7. Call to Action (Stay, Dine, Celebrate) */}
      <section className="py-24 bg-[#FAF8F4] text-[#333333]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-8">
          <Quote className="h-10 w-10 text-[#C8A96A] mx-auto opacity-50" />
          <div className="space-y-3">
            <span className="text-xs font-semibold tracking-widest text-[#C8A96A] uppercase block">Experience Now</span>
            <h2 className="text-3xl sm:text-4xl font-serif">Ready to Experience Unmatched Comfort?</h2>
            <p className="text-xs sm:text-sm text-gray-500 font-light max-w-md mx-auto leading-relaxed">
              Let us handle your corporate stay, weekend family retreat, or customized banquet celebration in Jabalpur.
            </p>
          </div>
          <div className="flex justify-center gap-4 pt-2">
            <button
              onClick={() => onOpenBooking("room")}
              id="about-cta-book-btn"
              className="px-8 py-4 bg-[#1C1C1C] hover:bg-[#C8A96A] hover:text-[#1C1C1C] text-white text-xs font-semibold uppercase tracking-widest rounded-lg transition-luxury shadow-lg active:scale-95 cursor-pointer"
            >
              Book Your Stay
            </button>
            <button
              onClick={() => onOpenBooking("banquet")}
              id="about-cta-enquire-btn"
              className="px-8 py-4 bg-transparent hover:bg-[#1C1C1C]/5 text-[#1C1C1C] border border-black/10 font-semibold tracking-widest text-xs uppercase rounded-lg transition-luxury active:scale-95 cursor-pointer"
            >
              Enquire Banquet
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
