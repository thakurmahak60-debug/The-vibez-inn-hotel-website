import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, Users, Check, Phone, Mail, Utensils, Sparkles, Bed, Clock } from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialType?: "room" | "table" | "banquet";
  initialRoomId?: string;
}

export default function BookingModal({ isOpen, onClose, initialType = "room", initialRoomId = "" }: BookingModalProps) {
  const [inquiryType, setInquiryType] = useState<"room" | "table" | "banquet">(initialType);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    roomId: initialRoomId || "executive-suite",
    checkIn: "",
    checkOut: "",
    guests: "2",
    date: "",
    time: "19:00",
    eventDate: "",
    eventType: "Birthday Party",
    specialRequests: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [bookingRef, setBookingRef] = useState("");

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\+?[0-9\s-]{10,14}$/.test(formData.phone.trim())) {
      newErrors.phone = "Please enter a valid phone number";
    }
    if (formData.email.trim() && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (inquiryType === "room") {
      if (!formData.checkIn) newErrors.checkIn = "Check-in date is required";
      if (!formData.checkOut) newErrors.checkOut = "Check-out date is required";
      if (formData.checkIn && formData.checkOut && new Date(formData.checkIn) >= new Date(formData.checkOut)) {
        newErrors.checkOut = "Check-out must be after check-in";
      }
    } else if (inquiryType === "table") {
      if (!formData.date) newErrors.date = "Reservation date is required";
    } else if (inquiryType === "banquet") {
      if (!formData.eventDate) newErrors.eventDate = "Event date is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");

    // Simulate luxury API booking delay
    setTimeout(() => {
      const refId = `VIBEZ-${Math.floor(100000 + Math.random() * 900000)}`;
      setBookingRef(refId);
      setStatus("success");
    }, 2200);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#121212]/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            id="booking-modal-card"
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#C8A96A]/20 bg-[#1C1C1C] text-[#FAF8F4] shadow-2xl"
          >
            {/* Top gold bar accent */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#C8A96A] via-[#E2D1B2] to-[#C8A96A]" />

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#FAF8F4]/10">
              <div>
                <span className="text-xs font-semibold tracking-widest text-[#C8A96A] uppercase">Reservations</span>
                <h3 className="text-2xl font-serif font-medium mt-1">
                  {status === "success" ? "Enquiry Confirmed" : "Luxury Booking Enquiry"}
                </h3>
              </div>
              <button
                onClick={onClose}
                id="close-modal-btn"
                className="rounded-full p-2 text-[#FAF8F4]/60 hover:bg-[#FAF8F4]/10 hover:text-[#FAF8F4] transition-all"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="max-h-[75vh] overflow-y-auto px-6 py-6">
              {status === "idle" && (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Category selector */}
                  <div className="grid grid-cols-3 gap-2 p-1 bg-[#2D2D2D]/60 rounded-xl border border-[#FAF8F4]/5">
                    <button
                      type="button"
                      id="room-booking-tab"
                      onClick={() => { setInquiryType("room"); setErrors({}); }}
                      className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-3 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all ${
                        inquiryType === "room"
                          ? "bg-[#C8A96A] text-[#1C1C1C]"
                          : "text-[#FAF8F4]/70 hover:bg-[#FAF8F4]/5"
                      }`}
                    >
                      <Bed className="h-4 w-4" />
                      <span>Stay</span>
                    </button>
                    <button
                      type="button"
                      id="dining-booking-tab"
                      onClick={() => { setInquiryType("table"); setErrors({}); }}
                      className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-3 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all ${
                        inquiryType === "table"
                          ? "bg-[#C8A96A] text-[#1C1C1C]"
                          : "text-[#FAF8F4]/70 hover:bg-[#FAF8F4]/5"
                      }`}
                    >
                      <Utensils className="h-4 w-4" />
                      <span>Dine</span>
                    </button>
                    <button
                      type="button"
                      id="banquet-booking-tab"
                      onClick={() => { setInquiryType("banquet"); setErrors({}); }}
                      className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-3 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all ${
                        inquiryType === "banquet"
                          ? "bg-[#C8A96A] text-[#1C1C1C]"
                          : "text-[#FAF8F4]/70 hover:bg-[#FAF8F4]/5"
                      }`}
                    >
                      <Sparkles className="h-4 w-4" />
                      <span>Celebrate</span>
                    </button>
                  </div>

                  {/* Dynamic Fields based on Inquiry Type */}
                  <div className="space-y-4">
                    {inquiryType === "room" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                          <label className="block text-xs font-medium uppercase tracking-wider text-[#C8A96A] mb-1.5">Select Suite / Room</label>
                          <select
                            name="roomId"
                            value={formData.roomId}
                            onChange={handleInputChange}
                            className="w-full bg-[#2D2D2D] border border-[#FAF8F4]/10 rounded-xl px-4 py-3 text-sm text-[#FAF8F4] focus:outline-none focus:border-[#C8A96A] transition-all"
                          >
                            <option value="executive-suite">Executive Suite (Wooden Flooring & TV lounge)</option>
                            <option value="deluxe-room">Deluxe Premium Room (Wood Panel & Swan Art)</option>
                            <option value="standard-room">Superior Comfort Room (Affordable Luxury)</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-medium uppercase tracking-wider text-[#C8A96A] mb-1.5">Check-In Date</label>
                          <div className="relative">
                            <input
                              type="date"
                              name="checkIn"
                              value={formData.checkIn}
                              onChange={handleInputChange}
                              min={new Date().toISOString().split("T")[0]}
                              className="w-full bg-[#2D2D2D] border border-[#FAF8F4]/10 rounded-xl px-4 py-3 pl-10 text-sm text-[#FAF8F4] focus:outline-none focus:border-[#C8A96A] transition-all"
                            />
                            <Calendar className="absolute left-3.5 top-3.5 h-4 w-4 text-[#C8A96A]" />
                          </div>
                          {errors.checkIn && <p className="text-rose-400 text-xs mt-1">{errors.checkIn}</p>}
                        </div>
                        <div>
                          <label className="block text-xs font-medium uppercase tracking-wider text-[#C8A96A] mb-1.5">Check-Out Date</label>
                          <div className="relative">
                            <input
                              type="date"
                              name="checkOut"
                              value={formData.checkOut}
                              onChange={handleInputChange}
                              min={formData.checkIn || new Date().toISOString().split("T")[0]}
                              className="w-full bg-[#2D2D2D] border border-[#FAF8F4]/10 rounded-xl px-4 py-3 pl-10 text-sm text-[#FAF8F4] focus:outline-none focus:border-[#C8A96A] transition-all"
                            />
                            <Calendar className="absolute left-3.5 top-3.5 h-4 w-4 text-[#C8A96A]" />
                          </div>
                          {errors.checkOut && <p className="text-rose-400 text-xs mt-1">{errors.checkOut}</p>}
                        </div>
                      </div>
                    )}

                    {inquiryType === "table" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium uppercase tracking-wider text-[#C8A96A] mb-1.5">Reservation Date</label>
                          <div className="relative">
                            <input
                              type="date"
                              name="date"
                              value={formData.date}
                              onChange={handleInputChange}
                              min={new Date().toISOString().split("T")[0]}
                              className="w-full bg-[#2D2D2D] border border-[#FAF8F4]/10 rounded-xl px-4 py-3 pl-10 text-sm text-[#FAF8F4] focus:outline-none focus:border-[#C8A96A] transition-all"
                            />
                            <Calendar className="absolute left-3.5 top-3.5 h-4 w-4 text-[#C8A96A]" />
                          </div>
                          {errors.date && <p className="text-rose-400 text-xs mt-1">{errors.date}</p>}
                        </div>
                        <div>
                          <label className="block text-xs font-medium uppercase tracking-wider text-[#C8A96A] mb-1.5">Preferred Time</label>
                          <div className="relative">
                            <input
                              type="time"
                              name="time"
                              value={formData.time}
                              onChange={handleInputChange}
                              className="w-full bg-[#2D2D2D] border border-[#FAF8F4]/10 rounded-xl px-4 py-3 pl-10 text-sm text-[#FAF8F4] focus:outline-none focus:border-[#C8A96A] transition-all"
                            />
                            <Clock className="absolute left-3.5 top-3.5 h-4 w-4 text-[#C8A96A]" />
                          </div>
                        </div>
                      </div>
                    )}

                    {inquiryType === "banquet" && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium uppercase tracking-wider text-[#C8A96A] mb-1.5">Event Date</label>
                          <div className="relative">
                            <input
                              type="date"
                              name="eventDate"
                              value={formData.eventDate}
                              onChange={handleInputChange}
                              min={new Date().toISOString().split("T")[0]}
                              className="w-full bg-[#2D2D2D] border border-[#FAF8F4]/10 rounded-xl px-4 py-3 pl-10 text-sm text-[#FAF8F4] focus:outline-none focus:border-[#C8A96A] transition-all"
                            />
                            <Calendar className="absolute left-3.5 top-3.5 h-4 w-4 text-[#C8A96A]" />
                          </div>
                          {errors.eventDate && <p className="text-rose-400 text-xs mt-1">{errors.eventDate}</p>}
                        </div>
                        <div>
                          <label className="block text-xs font-medium uppercase tracking-wider text-[#C8A96A] mb-1.5">Occasion / Event Type</label>
                          <select
                            name="eventType"
                            value={formData.eventType}
                            onChange={handleInputChange}
                            className="w-full bg-[#2D2D2D] border border-[#FAF8F4]/10 rounded-xl px-4 py-3 text-sm text-[#FAF8F4] focus:outline-none focus:border-[#C8A96A] transition-all"
                          >
                            <option value="Birthday Party">Birthday Celebration</option>
                            <option value="Anniversary Party">Anniversary Party</option>
                            <option value="Family Gathering">Family Get-together</option>
                            <option value="Corporate Meeting">Corporate Meeting / Seminar</option>
                            <option value="Wedding / Engagement">Engagement / Sangeet Ceremony</option>
                            <option value="Other">Other Occasion</option>
                          </select>
                        </div>
                      </div>
                    )}

                    {/* Guest Count (Shared) */}
                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-[#C8A96A] mb-1.5">Number of Guests</label>
                      <div className="relative">
                        <select
                          name="guests"
                          value={formData.guests}
                          onChange={handleInputChange}
                          className="w-full bg-[#2D2D2D] border border-[#FAF8F4]/10 rounded-xl px-4 py-3 pl-10 text-sm text-[#FAF8F4] focus:outline-none focus:border-[#C8A96A] transition-all"
                        >
                          <option value="1">1 Guest</option>
                          <option value="2">2 Guests</option>
                          <option value="3">3 Guests</option>
                          <option value="4">4 Guests</option>
                          {inquiryType === "table" && (
                            <>
                              <option value="5-8">5 to 8 Guests</option>
                              <option value="8+">8+ Guests (Group Dining)</option>
                            </>
                          )}
                          {inquiryType === "banquet" && (
                            <>
                              <option value="20-50">20 to 50 Guests</option>
                              <option value="50-100">50 to 100 Guests</option>
                              <option value="100-200">100 to 200 Guests</option>
                              <option value="200+">200+ Guests</option>
                            </>
                          )}
                        </select>
                        <Users className="absolute left-3.5 top-3.5 h-4 w-4 text-[#C8A96A]" />
                      </div>
                    </div>
                  </div>

                  <hr className="border-[#FAF8F4]/10 my-4" />

                  {/* Contact Fields */}
                  <div className="space-y-4">
                    <span className="text-xs font-semibold tracking-widest text-[#C8A96A] uppercase block">Guest Information</span>
                    
                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-[#C8A96A] mb-1.5">Your Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className={`w-full bg-[#2D2D2D] border rounded-xl px-4 py-3 text-sm text-[#FAF8F4] focus:outline-none focus:border-[#C8A96A] transition-all ${
                          errors.name ? "border-rose-400" : "border-[#FAF8F4]/10"
                        }`}
                      />
                      {errors.name && <p className="text-rose-400 text-xs mt-1">{errors.name}</p>}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-[#C8A96A] mb-1.5">Phone Number *</label>
                        <div className="relative">
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="+91 70892 41199"
                            className={`w-full bg-[#2D2D2D] border rounded-xl px-4 py-3 pl-10 text-sm text-[#FAF8F4] focus:outline-none focus:border-[#C8A96A] transition-all ${
                              errors.phone ? "border-rose-400" : "border-[#FAF8F4]/10"
                            }`}
                          />
                          <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-[#C8A96A]" />
                        </div>
                        {errors.phone && <p className="text-rose-400 text-xs mt-1">{errors.phone}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-medium uppercase tracking-wider text-[#C8A96A] mb-1.5">Email Address (Optional)</label>
                        <div className="relative">
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="yourname@gmail.com"
                            className={`w-full bg-[#2D2D2D] border rounded-xl px-4 py-3 pl-10 text-sm text-[#FAF8F4] focus:outline-none focus:border-[#C8A96A] transition-all ${
                              errors.email ? "border-rose-400" : "border-[#FAF8F4]/10"
                            }`}
                          />
                          <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-[#C8A96A]" />
                        </div>
                        {errors.email && <p className="text-rose-400 text-xs mt-1">{errors.email}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-[#C8A96A] mb-1.5">Special Requests or Occasion Notes (Optional)</label>
                      <textarea
                        name="specialRequests"
                        value={formData.specialRequests}
                        onChange={handleInputChange}
                        rows={3}
                        placeholder="Any dietary preferences, surprise arrangements, or check-in requirements..."
                        className="w-full bg-[#2D2D2D] border border-[#FAF8F4]/10 rounded-xl px-4 py-3 text-sm text-[#FAF8F4] focus:outline-none focus:border-[#C8A96A] transition-all resize-none"
                      />
                    </div>
                  </div>

                  {/* Submission Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      id="submit-booking-enquiry"
                      className="w-full bg-[#C8A96A] hover:bg-[#A5874E] text-[#1C1C1C] font-semibold py-4 rounded-xl tracking-wider text-xs uppercase transition-luxury shadow-lg shadow-[#C8A96A]/10 active:scale-[0.98]"
                    >
                      Submit Booking Enquiry
                    </button>
                    <p className="text-center text-[10px] text-[#FAF8F4]/40 mt-3 font-medium">
                      By submitting, you agree to our privacy policy. No direct payment required.
                    </p>
                  </div>
                </form>
              )}

              {/* Submitting Loading State */}
              {status === "submitting" && (
                <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
                  <div className="relative h-20 w-20 mb-8">
                    {/* Concentric spinning rings */}
                    <div className="absolute inset-0 rounded-full border-2 border-[#C8A96A]/20" />
                    <div className="absolute inset-0 rounded-full border-t-2 border-r-2 border-[#C8A96A] animate-spin" />
                    <div className="absolute inset-4 rounded-full border-b-2 border-l-2 border-[#FAF8F4]/20 animate-spin" style={{ animationDirection: "reverse" }} />
                  </div>
                  <h4 className="text-xl font-serif font-medium text-[#C8A96A]">Verifying Reservation Details</h4>
                  <p className="text-sm text-[#FAF8F4]/60 mt-2 max-w-sm">
                    Connecting with our front desk in Jabalpur to check room availability and block selected dates...
                  </p>
                  {/* Fake animated sequence lines */}
                  <div className="mt-8 w-48 bg-[#FAF8F4]/10 h-1 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ x: "-100%" }}
                      animate={{ x: "100%" }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                      className="h-full bg-gradient-to-r from-transparent via-[#C8A96A] to-transparent w-2/3"
                    />
                  </div>
                </div>
              )}

              {/* Success State */}
              {status === "success" && (
                <div className="py-10 px-4 text-center space-y-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, type: "spring", stiffness: 100 }}
                    className="mx-auto w-16 h-16 bg-[#C8A96A]/10 border border-[#C8A96A] rounded-full flex items-center justify-center text-[#C8A96A]"
                  >
                    <Check className="h-8 w-8 stroke-[3]" />
                  </motion.div>

                  <div className="space-y-2">
                    <span className="text-xs font-semibold tracking-widest text-[#C8A96A] uppercase block">Enquiry Completed</span>
                    <h4 className="text-2xl font-serif font-medium">Thank You, {formData.name}!</h4>
                    <p className="text-sm text-[#FAF8F4]/70 max-w-md mx-auto">
                      Your premium reservation request has been registered in our database. An executive from Hotel The Vibez Inn will call you shortly to confirm your booking.
                    </p>
                  </div>

                  {/* Summary Card */}
                  <div className="max-w-md mx-auto rounded-xl bg-[#2D2D2D]/60 border border-[#FAF8F4]/5 p-5 text-left space-y-3">
                    <div className="flex justify-between items-center text-xs pb-2 border-b border-[#FAF8F4]/10">
                      <span className="text-[#FAF8F4]/50">Booking Reference ID</span>
                      <span className="font-mono font-bold text-[#C8A96A] tracking-wider">{bookingRef}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-sm pt-1">
                      <div>
                        <span className="text-[10px] uppercase text-[#FAF8F4]/40 tracking-wider block">Service Type</span>
                        <span className="font-medium text-[#FAF8F4] capitalize">{inquiryType} Enquiry</span>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase text-[#FAF8F4]/40 tracking-wider block">Guests Registered</span>
                        <span className="font-medium text-[#FAF8F4]">{formData.guests} Persons</span>
                      </div>

                      {inquiryType === "room" && (
                        <>
                          <div className="col-span-2">
                            <span className="text-[10px] uppercase text-[#FAF8F4]/40 tracking-wider block">Accommodation</span>
                            <span className="font-medium text-[#FAF8F4]">
                              {formData.roomId === "executive-suite" ? "Executive Suite" : formData.roomId === "deluxe-room" ? "Deluxe Premium Room" : "Superior Comfort Room"}
                            </span>
                          </div>
                          <div>
                            <span className="text-[10px] uppercase text-[#FAF8F4]/40 tracking-wider block">Check-In</span>
                            <span className="font-medium text-[#FAF8F4]">{formData.checkIn}</span>
                          </div>
                          <div>
                            <span className="text-[10px] uppercase text-[#FAF8F4]/40 tracking-wider block">Check-Out</span>
                            <span className="font-medium text-[#FAF8F4]">{formData.checkOut}</span>
                          </div>
                        </>
                      )}

                      {inquiryType === "table" && (
                        <>
                          <div>
                            <span className="text-[10px] uppercase text-[#FAF8F4]/40 tracking-wider block">Date</span>
                            <span className="font-medium text-[#FAF8F4]">{formData.date}</span>
                          </div>
                          <div>
                            <span className="text-[10px] uppercase text-[#FAF8F4]/40 tracking-wider block">Timing</span>
                            <span className="font-medium text-[#FAF8F4]">{formData.time} Hrs</span>
                          </div>
                        </>
                      )}

                      {inquiryType === "banquet" && (
                        <>
                          <div>
                            <span className="text-[10px] uppercase text-[#FAF8F4]/40 tracking-wider block">Celebration Date</span>
                            <span className="font-medium text-[#FAF8F4]">{formData.eventDate}</span>
                          </div>
                          <div>
                            <span className="text-[10px] uppercase text-[#FAF8F4]/40 tracking-wider block">Event Type</span>
                            <span className="font-medium text-[#FAF8F4]">{formData.eventType}</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#FAF8F4]/10 max-w-md mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#FAF8F4]/60">
                      <Phone className="h-4 w-4 text-[#C8A96A]" />
                      <span>Direct line: +91 70892 41199</span>
                    </div>
                    <button
                      onClick={onClose}
                      className="w-full sm:w-auto px-6 py-2.5 bg-[#FAF8F4]/10 hover:bg-[#FAF8F4]/20 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
