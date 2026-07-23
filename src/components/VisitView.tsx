import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  MapPin, Phone, Clock, Compass, ParkingSquare, 
  Send, Mail, HelpCircle, Check, ChevronDown, ChevronUp, ExternalLink 
} from "lucide-react";
import { FAQS, NEARBY_ATTRACTIONS } from "../data/hotelData";

export default function VisitView() {
  // FAQ accordion active state
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(0);

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (formErrors[e.target.name]) {
      setFormErrors({ ...formErrors, [e.target.name]: "" });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!formData.name.trim()) errors.name = "Full name is required";
    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required";
    } else if (!/^\+?[0-9\s-]{10,14}$/.test(formData.phone.trim())) {
      errors.phone = "Enter a valid phone number";
    }
    if (formData.email.trim() && !/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Enter a valid email address";
    }
    if (!formData.message.trim()) errors.message = "Message content is required";

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormStatus("submitting");

    // Simulate API submission delay
    setTimeout(() => {
      setFormStatus("success");
      setFormData({ name: "", phone: "", email: "", message: "" });
    }, 2000);
  };

  const toggleFaq = (idx: number) => {
    setExpandedFaqIndex(expandedFaqIndex === idx ? null : idx);
  };

  // Google Map route link
  const directionLink = "https://maps.google.com/?q=Hotel+The+Vibez+Inn+Besides+Kaidikhana+Ring+Road+Tilhari+Jabalpur+Madhya+Pradesh+482021";

  return (
    <div className="w-full bg-[#FAF8F4] text-[#333333] pt-24 pb-20 selection:bg-[#C8A96A] selection:text-[#1C1C1C]">
      
      {/* 1. Header Banner */}
      <section className="relative py-24 text-center bg-black text-white overflow-hidden border-b border-[#C8A96A]/20">
        {/* Banner Section Photo */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1600"
            alt="Hotel The Vibez Inn luxury facade"
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-[#1C1C1C]/40 to-black/60 z-10" />
        </div>
        <div className="relative z-20 max-w-4xl mx-auto px-4 space-y-4">
          <span className="text-xs font-semibold tracking-[0.3em] text-[#C8A96A] uppercase block">
            Location & Contacts
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif tracking-tight leading-tight">
            Visit & Contact Us
          </h1>
          <p className="text-xs sm:text-sm text-gray-300 font-light max-w-lg mx-auto leading-relaxed">
            Locate our premium boutique hotel besides Kaidikhana on Ring Road, and connect immediately with our reservations office.
          </p>
        </div>
      </section>

      {/* 2. Interactive Map & Coordinates Block */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start text-left">
            
            {/* Contact Information Card */}
            <div className="space-y-8 lg:col-span-1 bg-white p-8 rounded-2xl shadow-lg border border-black/[0.03]">
              <div className="space-y-2">
                <span className="text-xs font-semibold tracking-widest text-[#C8A96A] uppercase block">Official Desk</span>
                <h2 className="text-2xl font-serif font-medium">Hotel The Vibez Inn</h2>
              </div>

              <div className="space-y-6">
                
                {/* Address details */}
                <div className="flex gap-4 items-start">
                  <div className="h-10 w-10 shrink-0 rounded-lg bg-[#C8A96A]/10 flex items-center justify-center text-[#C8A96A]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="space-y-1 text-xs sm:text-sm">
                    <span className="font-bold text-gray-800 uppercase text-[10px] tracking-wider block">Address</span>
                    <p className="text-gray-600 font-light leading-relaxed">
                      Besides Kaidikhana,<br />
                      Ring Road, Tilhari,<br />
                      Jabalpur, Madhya Pradesh 482021
                    </p>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex gap-4 items-start">
                  <div className="h-10 w-10 shrink-0 rounded-lg bg-[#C8A96A]/10 flex items-center justify-center text-[#C8A96A]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="space-y-1 text-xs sm:text-sm">
                    <span className="font-bold text-gray-800 uppercase text-[10px] tracking-wider block">Phone & WhatsApp</span>
                    <a href="tel:+917089241199" className="text-[#C8A96A] font-semibold hover:underline block">
                      +91 70892 41199
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-4 items-start">
                  <div className="h-10 w-10 shrink-0 rounded-lg bg-[#C8A96A]/10 flex items-center justify-center text-[#C8A96A]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div className="space-y-1 text-xs sm:text-sm">
                    <span className="font-bold text-gray-800 uppercase text-[10px] tracking-wider block">Timings</span>
                    <p className="text-gray-600 font-light">
                      <strong>Hotel Check-in:</strong> 24 Hours Daily<br />
                      <strong>Restaurant Desk:</strong> 11 AM – 11:30 PM
                    </p>
                  </div>
                </div>

                {/* Parking availability */}
                <div className="flex gap-4 items-start">
                  <div className="h-10 w-10 shrink-0 rounded-lg bg-[#C8A96A]/10 flex items-center justify-center text-[#C8A96A]">
                    <ParkingSquare className="h-5 w-5" />
                  </div>
                  <div className="space-y-1 text-xs sm:text-sm">
                    <span className="font-bold text-gray-800 uppercase text-[10px] tracking-wider block">Parking Status</span>
                    <span className="inline-block py-1 px-2.5 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded text-[10px] font-bold uppercase tracking-wider">
                      Spacious Free Parking Available
                    </span>
                  </div>
                </div>

              </div>

              <div className="pt-6 border-t border-gray-100 flex gap-4">
                <a
                  href={directionLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="visit-directions-btn"
                  className="flex-1 text-center py-3.5 bg-[#C8A96A] hover:bg-[#1C1C1C] text-[#1C1C1C] hover:text-white font-semibold text-xs uppercase tracking-wider rounded-lg transition-luxury shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Google Map Panel */}
            <div className="lg:col-span-2 relative rounded-2xl overflow-hidden shadow-xl border border-black/[0.05] h-[450px] bg-gray-200">
              <iframe
                title="Hotel The Vibez Inn Location Map Jabalpur"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3668.7905877869687!2d80.0039234!3d23.1413845!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3981b16d56f6ab41%3A0xe54cb831e5f8f8ef!2sHotel%20The%20Vibez%20Inn!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>

          </div>

        </div>
      </section>

      {/* 3. Contact Form & FAQ Joint Section */}
      <section className="py-24 bg-[#1C1C1C] text-white border-y border-[#C8A96A]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Contact Inquiry Form */}
            <div className="space-y-8 bg-[#2D2D2D]/40 p-8 sm:p-10 rounded-2xl border border-white/5 text-left">
              <div className="space-y-2">
                <span className="text-xs font-semibold tracking-widest text-[#C8A96A] uppercase block">Contact Form</span>
                <h3 className="text-2xl font-serif text-white">Send Us a Direct Message</h3>
                <p className="text-xs text-gray-400 font-light leading-relaxed">
                  Have specific requests? Write to our customer experience office and we'll reply within 24 business hours.
                </p>
              </div>

              {formStatus === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-6"
                >
                  <div className="mx-auto w-14 h-14 bg-[#C8A96A]/15 border border-[#C8A96A] rounded-full flex items-center justify-center text-[#C8A96A]">
                    <Check className="h-6 w-6 stroke-[3]" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-lg font-serif font-medium text-white">Message Transmitted!</h4>
                    <p className="text-xs text-gray-400 max-w-xs mx-auto">
                      Thank you. Your message has been received by the Hotel The Vibez Inn management. We will get back to you shortly.
                    </p>
                  </div>
                  <button
                    onClick={() => setFormStatus("idle")}
                    className="px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-semibold uppercase tracking-wider transition-all"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-[#C8A96A] mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Jane Doe"
                      disabled={formStatus === "submitting"}
                      className={`w-full bg-[#121212] border rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#C8A96A] transition-all ${
                        formErrors.name ? "border-rose-400" : "border-white/10"
                      }`}
                    />
                    {formErrors.name && <p className="text-rose-400 text-[10px] mt-1">{formErrors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-[#C8A96A] mb-1.5">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 70892 41199"
                        disabled={formStatus === "submitting"}
                        className={`w-full bg-[#121212] border rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#C8A96A] transition-all ${
                          formErrors.phone ? "border-rose-400" : "border-white/10"
                        }`}
                      />
                      {formErrors.phone && <p className="text-rose-400 text-[10px] mt-1">{formErrors.phone}</p>}
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-[#C8A96A] mb-1.5">Email Address (Optional)</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="yourname@gmail.com"
                        disabled={formStatus === "submitting"}
                        className={`w-full bg-[#121212] border rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#C8A96A] transition-all ${
                          formErrors.email ? "border-rose-400" : "border-white/10"
                        }`}
                      />
                      {formErrors.email && <p className="text-rose-400 text-[10px] mt-1">{formErrors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-[#C8A96A] mb-1.5">Your Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      placeholder="Type your question or customized event request details here..."
                      disabled={formStatus === "submitting"}
                      className={`w-full bg-[#121212] border rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#C8A96A] transition-all resize-none ${
                        formErrors.message ? "border-rose-400" : "border-white/10"
                      }`}
                    />
                    {formErrors.message && <p className="text-rose-400 text-[10px] mt-1">{formErrors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    id="submit-contact-form"
                    disabled={formStatus === "submitting"}
                    className="w-full py-4 bg-[#C8A96A] hover:bg-[#A5874E] text-[#1C1C1C] font-semibold text-xs uppercase tracking-widest rounded-xl transition-luxury shadow-lg shadow-[#C8A96A]/10 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <span>{formStatus === "submitting" ? "Transmitting..." : "Send Message"}</span>
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>

            {/* Accordion FAQ Section */}
            <div className="space-y-8 text-left">
              <div className="space-y-2">
                <span className="text-xs font-semibold tracking-widest text-[#C8A96A] uppercase block">Common Queries</span>
                <h3 className="text-3xl font-serif text-white">Frequently Asked Questions</h3>
                <p className="text-xs text-gray-400 font-light leading-relaxed">
                  Can't find what you're looking for? Explore our answered questions below or call our support line.
                </p>
              </div>

              <div className="space-y-4">
                {FAQS.map((faq, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-white/5 bg-[#2D2D2D]/20 overflow-hidden"
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      id={`faq-btn-${idx}`}
                      className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-white/5 transition-all text-sm font-medium tracking-wide text-white focus:outline-none cursor-pointer"
                    >
                      <span>{faq.question}</span>
                      {expandedFaqIndex === idx ? (
                        <ChevronUp className="h-4 w-4 text-[#C8A96A]" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-[#C8A96A]" />
                      )}
                    </button>

                    <AnimatePresence initial={false}>
                      {expandedFaqIndex === idx && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: "auto" }}
                          exit={{ height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-5 text-xs text-gray-400 font-light leading-relaxed border-t border-white/[0.03] pt-4 bg-[#121212]/30">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Nearby Attractions List segment */}
      <section className="py-24 bg-[#FAF8F4] text-[#333333]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-semibold tracking-widest text-[#C8A96A] uppercase block">Location Advantages</span>
            <h2 className="text-3xl sm:text-4xl font-serif">Explore Jabalpur</h2>
            <p className="text-xs sm:text-sm text-gray-500 font-light">
              We are conveniently located near high-profile scenic sights and historical icons in Madhya Pradesh.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {NEARBY_ATTRACTIONS.map((att) => (
              <div
                key={att.name}
                className="p-6 bg-white rounded-xl border border-black/[0.03] shadow-md hover:shadow-xl hover:border-[#C8A96A]/20 transition-luxury text-left flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <h4 className="text-sm font-bold text-gray-800 tracking-wide font-serif">{att.name}</h4>
                    <span className="inline-block py-1 px-2 bg-[#FAF8F4] text-[#C8A96A] font-mono text-[9px] font-bold rounded border border-[#C8A96A]/10 shrink-0 uppercase">
                      {att.distance}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 font-light leading-relaxed">
                    {att.desc}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-[9px] font-mono font-bold text-[#C8A96A] uppercase tracking-wider">
                  <Compass className="h-3.5 w-3.5" />
                  <span>Central Jabalpur</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
