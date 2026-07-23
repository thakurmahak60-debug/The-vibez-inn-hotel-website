import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Star, ShieldCheck, Heart, MapPin, Bed, Utensils, Sparkles, 
  Users, Zap, Coins, Tv, Wifi, ParkingCircle, Clock, 
  ChevronLeft, ChevronRight, MessageCircle, Instagram, ExternalLink, CalendarDays, Award
} from "lucide-react";
import { ROOMS, REVIEWS, WHY_CHOOSE_US, INSTAGRAM_FEED } from "../data/hotelData";

const TOUR_SPACES = [
  {
    id: "tour-1",
    category: "celebrations",
    title: "Entrance Facade",
    desc: "Breathtaking night view of Hotel The Vibez Inn with premium exterior lighting design",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=1200",
    size: "md:col-span-8 h-80"
  },
  {
    id: "tour-2",
    category: "dining",
    title: "Rooftop Pergola",
    desc: "Bespoke white wooden pergola draped in lush climbing vines, glowing with warm hanging bulbs over modern dining setups against a rustic red brick wall",
    image: "https://images.unsplash.com/photo-1531971589569-0d9370cbe1e5?auto=format&fit=crop&q=80&w=1200",
    size: "md:col-span-4 h-80"
  },
  {
    id: "tour-3",
    category: "dining",
    title: "Vibez Club & Lounge",
    desc: "Sleek red velvet seating, sound panels, and a premium high-end modern party vibe",
    image: "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?auto=format&fit=crop&q=80&w=1200",
    size: "md:col-span-4 h-96"
  },
  {
    id: "tour-4",
    category: "stays",
    title: "Executive Bedroom Suite",
    desc: "Rich wood finishes, twin customized lounge chairs, and meticulous layouts for supreme comfort",
    image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=1200",
    size: "md:col-span-8 h-96"
  },
  {
    id: "tour-5",
    category: "celebrations",
    title: "Birthday Lawn & Arch",
    desc: "Stunning custom event balloon decorations set up on our gorgeous outdoor rooftop terrace",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=1200",
    size: "md:col-span-4 h-80"
  },
  {
    id: "tour-6",
    category: "celebrations",
    title: "Rooftop Garden Aerial",
    desc: "Overhead twilight panorama of our lush, vine-wrapped pillars and welcoming outdoor tables",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200",
    size: "md:col-span-4 h-80"
  },
  {
    id: "tour-7",
    category: "dining",
    title: "The Vibez Garden Roof Pub",
    desc: "Ancient tree with twinkling fairy lights and cozy hanging porch lanterns",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=1200",
    size: "md:col-span-4 h-80"
  },
  {
    id: "tour-8",
    category: "stays",
    title: "Luxury Corridors",
    desc: "Modern entryway design lit in colorful ambient neon hues for safe, premium vibes",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1200",
    size: "md:col-span-12 h-64"
  }
];

interface HomeViewProps {
  onNavigateToPage: (page: string) => void;
  onOpenBooking: (type: "room" | "table" | "banquet", roomId?: string) => void;
  onImageClick: (url: string, caption: string) => void;
}

export default function HomeView({ onNavigateToPage, onOpenBooking, onImageClick }: HomeViewProps) {
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);
  const [galleryFilter, setGalleryFilter] = useState<"all" | "stays" | "dining" | "celebrations">("all");

  const nextReview = () => {
    setActiveReviewIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const prevReview = () => {
    setActiveReviewIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  // Maps icon strings in hotelData to Lucide React components
  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case "Bed": return <Bed className="h-6 w-6 text-[#C8A96A]" />;
      case "Utensils": return <Utensils className="h-6 w-6 text-[#C8A96A]" />;
      case "MapPin": return <MapPin className="h-6 w-6 text-[#C8A96A]" />;
      case "Sparkles": return <Sparkles className="h-6 w-6 text-[#C8A96A]" />;
      case "Users": return <Users className="h-6 w-6 text-[#C8A96A]" />;
      case "ShieldCheck": return <ShieldCheck className="h-6 w-6 text-[#C8A96A]" />;
      case "Heart": return <Heart className="h-6 w-6 text-[#C8A96A]" />;
      case "Zap": return <Zap className="h-6 w-6 text-[#C8A96A]" />;
      case "Coins": return <Coins className="h-6 w-6 text-[#C8A96A]" />;
      default: return <Sparkles className="h-6 w-6 text-[#C8A96A]" />;
    }
  };

  const handleScrollDown = () => {
    const nextSection = document.getElementById("trust-section");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="w-full">
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative min-h-screen lg:h-[95vh] w-full flex items-center justify-center overflow-hidden bg-black text-[#FAF8F4] pt-24 pb-16 lg:py-0">
        {/* Cinematic Backdrop Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&q=80&w=1920"
            alt="Hotel The Vibez Inn outdoor garden pergola dining"
            className="h-full w-full object-cover opacity-55 scale-105 animate-[pulse_12s_ease-in-out_infinite]"
            referrerPolicy="no-referrer"
          />
          {/* Elegant Parallax Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-[#1C1C1C]/60 to-black/95 z-10" />
        </div>

        {/* Hero floating decorative particles */}
        <div className="absolute inset-0 z-10 pointer-events-none opacity-20">
          <div className="absolute top-[15%] left-[20%] w-2 h-2 rounded-full bg-[#C8A96A] animate-ping" />
          <div className="absolute top-[65%] left-[80%] w-3 h-3 rounded-full bg-[#C8A96A] animate-ping [animation-duration:3s]" />
          <div className="absolute top-[40%] left-[85%] w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        </div>

        {/* Centered Hero Content Layout */}
        <div className="relative z-20 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          
          <div className="w-full flex flex-col items-center justify-center space-y-6 lg:space-y-8 mt-4 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-4 sm:space-y-6 flex flex-col items-center"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#C8A96A]/10 border border-[#C8A96A]/30 rounded-full text-[#C8A96A] text-xs font-mono uppercase tracking-widest w-fit">
                <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                Hotel The Vibez Inn Jabalpur
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif tracking-tight leading-[1.1] text-white">
                Delicious food, <br />
                <span className="font-serif italic text-[#C8A96A]">Cozy Ambience</span> & Memorable <br />
                Dining
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-[#FAF8F4]/80 font-sans max-w-2xl leading-relaxed font-light mx-auto">
                Relax in premium, thoughtfully designed rooms, enjoy delicious fresh Mughlai delicacies at Kaidikhana restaurant, and celebrate life's moments under one roof in Jabalpur.
              </p>
            </motion.div>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center"
            >
              <button
                onClick={() => onOpenBooking("room")}
                id="hero-book-now-btn"
                className="px-8 py-4 bg-[#C8A96A] hover:bg-[#A5874E] text-[#1C1C1C] font-semibold tracking-widest text-xs uppercase rounded-lg shadow-xl shadow-[#C8A96A]/10 transition-luxury active:scale-95 cursor-pointer flex items-center justify-center gap-2"
              >
                <CalendarDays className="h-4 w-4" />
                Book Your Stay
              </button>
              <button
                onClick={() => onNavigateToPage("menu")}
                id="hero-explore-menu-btn"
                className="px-8 py-4 bg-transparent hover:bg-white/5 text-[#FAF8F4] border border-[#FAF8F4]/20 hover:border-[#C8A96A] font-semibold tracking-widest text-xs uppercase rounded-lg transition-luxury active:scale-95 cursor-pointer flex items-center justify-center gap-2"
              >
                <Utensils className="h-4 w-4" />
                Explore Menu
              </button>
            </motion.div>
          </div>

        </div>

        {/* Animated Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 hidden lg:flex">
          <button
            onClick={handleScrollDown}
            id="scroll-indicator-btn"
            className="flex flex-col items-center text-[#FAF8F4]/50 hover:text-[#C8A96A] transition-all cursor-pointer focus:outline-none"
          >
            <span className="text-[10px] font-mono tracking-widest uppercase mb-1">Scroll</span>
            <div className="w-[18px] h-[30px] rounded-full border border-[#FAF8F4]/30 flex justify-center p-1">
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                className="w-1.5 h-1.5 rounded-full bg-[#C8A96A]"
              />
            </div>
          </button>
        </div>
      </section>

      {/* 2. TRUST SECTION */}
      <section id="trust-section" className="py-12 bg-[#1C1C1C] text-[#FAF8F4] border-y border-[#C8A96A]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
            <div className="p-4 border-r border-white/5 last:border-r-0 flex flex-col items-center justify-center space-y-1">
              <div className="flex items-center gap-1">
                <span className="text-xl font-bold font-serif text-white">4.5</span>
                <div className="flex text-[#C8A96A]">
                  <Star className="h-4 w-4 fill-current" />
                </div>
              </div>
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#FAF8F4]/60">Google Rating</span>
            </div>

            <div className="p-4 border-r border-white/5 last:border-r-0 flex flex-col items-center justify-center space-y-1">
              <span className="text-xl font-bold font-serif text-white">638+</span>
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#FAF8F4]/60">Happy Reviews</span>
            </div>

            <div className="p-4 border-r border-white/5 last:border-r-0 col-span-2 md:col-span-1 flex flex-col items-center justify-center space-y-1">
              <div className="flex items-center gap-1.5 text-[#C8A96A]">
                <Award className="h-5 w-5" />
                <span className="text-sm font-bold tracking-wider font-serif">Women-Owned</span>
              </div>
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#FAF8F4]/60">Proud Business</span>
            </div>

            <div className="p-4 border-r border-white/5 last:border-r-0 flex flex-col items-center justify-center space-y-1">
              <span className="text-xl font-bold font-serif text-white">100%</span>
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#FAF8F4]/60">Hygienic Kitchen</span>
            </div>

            <div className="p-4 flex flex-col items-center justify-center space-y-1">
              <span className="text-xl font-bold font-serif text-white">Secure</span>
              <span className="text-[10px] font-mono tracking-widest uppercase text-[#FAF8F4]/60">Parking & Wi-Fi</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT PREVIEW SECTION */}
      <section className="py-24 bg-[#FAF8F4] text-[#333333]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Image grid representing custom handcrafted vibe */}
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-8 overflow-hidden rounded-xl shadow-xl border border-black/5 hover:scale-[1.02] transition-luxury cursor-pointer">
                <img
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800"
                  alt="Kaidikhana Fine Dining Food"
                  onClick={() => onImageClick("https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1200", "Freshly prepared dining at Kaidikhana Restaurant")}
                  className="w-full h-72 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="col-span-4 overflow-hidden rounded-xl shadow-xl border border-black/5 mt-12 hover:scale-[1.02] transition-luxury cursor-pointer">
                <img
                  src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=400"
                  alt="Lobby reception hospitality"
                  onClick={() => onImageClick("https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=1200", "Our premium warm reception area")}
                  className="w-full h-44 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="col-span-4 overflow-hidden rounded-xl shadow-xl border border-black/5 hover:scale-[1.02] transition-luxury cursor-pointer">
                <img
                  src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=400"
                  alt="Banquet decoration"
                  onClick={() => onImageClick("https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=1200", "Celebrations setup on the rooftop garden")}
                  className="w-full h-44 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="col-span-8 overflow-hidden rounded-xl shadow-xl border border-black/5 -mt-8 hover:scale-[1.02] transition-luxury cursor-pointer">
                <img
                  src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=800"
                  alt="Deluxe Suite swan towel"
                  onClick={() => onImageClick("https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=1200", "Beautifully appointed rooms with premium swan towel art")}
                  className="w-full h-64 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Right text box */}
            <div className="space-y-8">
              <div className="space-y-3">
                <span className="text-xs font-semibold tracking-widest text-[#C8A96A] uppercase block">About Us</span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight leading-tight">
                  Where Comfort Meets Elegant Hospitality
                </h2>
              </div>
              <p className="text-sm sm:text-base text-gray-600 font-light leading-relaxed">
                Hotel The Vibez Inn offers a peaceful blend of comfort, hospitality, and exceptional service in Jabalpur. Located in the serene region of Tilhari besides Kaidikhana on Ring Road, our property has been crafted from the ground up to support boutique requirements for stays, culinary excursions, and premium celebrations.
              </p>
              <p className="text-sm sm:text-base text-gray-600 font-light leading-relaxed">
                Whether you're visiting for business, a family getaway, anniversaries, or simply a relaxing stay, our thoughtfully designed rooms, completely hygienic restaurant, and spacious banquet facilities create an unforgettable experience with professional female-led management ensuring absolute safety and sanitation.
              </p>
              <div className="pt-4 flex flex-wrap gap-4">
                <button
                  onClick={() => onNavigateToPage("about")}
                  id="about-read-story-btn"
                  className="px-6 py-3 bg-[#1C1C1C] hover:bg-[#C8A96A] hover:text-[#1C1C1C] text-white text-xs font-semibold uppercase tracking-wider rounded-lg transition-luxury shadow-lg active:scale-95 cursor-pointer"
                >
                  Our Full Story
                </button>
                <div className="flex items-center gap-2 pl-2">
                  <div className="h-10 w-10 rounded-full border border-[#C8A96A]/30 flex items-center justify-center text-[#C8A96A]">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div className="text-left">
                    <span className="text-[10px] uppercase text-gray-400 font-mono tracking-widest block">Quality Assured</span>
                    <span className="text-xs font-bold text-gray-800">Women-Owned Pride</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US SECTION */}
      <section className="py-24 bg-[#1C1C1C] text-[#FAF8F4] border-t border-[#C8A96A]/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-semibold tracking-widest text-[#C8A96A] uppercase block">Our Attributes</span>
            <h2 className="text-3xl sm:text-4xl font-serif tracking-tight text-white">Why Guests Prefer Us</h2>
            <p className="text-sm text-[#FAF8F4]/60 font-light max-w-lg mx-auto">
              Every detail at Hotel The Vibez Inn is managed with meticulous precision to craft an elite experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {WHY_CHOOSE_US.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative p-8 rounded-2xl bg-[#2D2D2D]/40 border border-[#FAF8F4]/5 hover:border-[#C8A96A]/30 transition-luxury hover:bg-[#2D2D2D]/80 flex flex-col text-left space-y-4"
              >
                <div className="h-12 w-12 rounded-xl bg-[#FAF8F4]/5 flex items-center justify-center group-hover:bg-[#C8A96A]/10 transition-luxury">
                  {getIconComponent(item.iconName)}
                </div>
                <div>
                  <h3 className="text-lg font-serif font-semibold text-white tracking-wide group-hover:text-[#C8A96A] transition-all">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#FAF8F4]/60 mt-2 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ROOMS SECTION */}
      <section className="py-24 bg-[#FAF8F4] text-[#333333]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
            <div className="space-y-4 text-left">
              <span className="text-xs font-semibold tracking-widest text-[#C8A96A] uppercase block">The Sanctuary</span>
              <h2 className="text-3xl sm:text-4xl font-serif tracking-tight">Luxurious Accommodations</h2>
              <p className="text-sm text-gray-500 font-light max-w-md">
                Thoughtfully designed rooms balancing premium textures, modern amenities, and peaceful residential layouts.
              </p>
            </div>
            <button
              onClick={() => onOpenBooking("room")}
              id="view-all-rooms-btn"
              className="px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#C8A96A] hover:text-[#A5874E] flex items-center gap-2 border border-[#C8A96A]/20 hover:border-[#C8A96A] rounded-lg transition-all self-start md:self-auto cursor-pointer"
            >
              <span>Enquire Accommodations</span>
              <CalendarDays className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ROOMS.map((room) => (
              <div
                key={room.id}
                className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-lg border border-black/[0.03] hover:shadow-2xl transition-luxury"
              >
                {/* Image panel */}
                <div className="relative h-64 overflow-hidden bg-gray-100 cursor-pointer">
                  <img
                    src={room.image}
                    alt={room.name}
                    onClick={() => onImageClick(room.image, room.name + " - " + room.description)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-luxury duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 py-1.5 px-3.5 bg-[#1C1C1C] text-[#C8A96A] text-[10px] font-mono uppercase tracking-widest rounded-full font-bold">
                    {room.priceTag}
                  </div>
                </div>

                {/* Info panel */}
                <div className="p-6 flex-1 flex flex-col justify-between text-left space-y-6">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <h3 className="text-xl font-serif font-medium group-hover:text-[#C8A96A] transition-all">
                        {room.name}
                      </h3>
                      <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">{room.size}</span>
                    </div>
                    <p className="text-xs text-gray-500 font-light leading-relaxed min-h-[48px]">
                      {room.description}
                    </p>
                    {/* Amenities list */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {room.amenities.slice(0, 4).map((amenity, i) => (
                        <span key={i} className="text-[10px] bg-gray-50 text-gray-600 border border-gray-100 py-1 px-2.5 rounded">
                          {amenity}
                        </span>
                      ))}
                      {room.amenities.length > 4 && (
                        <span className="text-[10px] bg-gray-50 text-[#C8A96A] border border-gray-100 py-1 px-2.5 rounded font-medium">
                          +{room.amenities.length - 4} More
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-4">
                    <span className="text-xs text-gray-400 font-mono">Max: {room.occupancy}</span>
                    <button
                      onClick={() => onOpenBooking("room", room.id)}
                      id={`book-${room.id}-btn`}
                      className="px-5 py-2.5 bg-[#C8A96A] hover:bg-[#1C1C1C] hover:text-white text-[#1C1C1C] font-semibold tracking-wider text-[10px] uppercase rounded transition-luxury cursor-pointer"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. RESTAURANT SECTION */}
      <section className="py-24 bg-[#1C1C1C] text-[#FAF8F4] border-y border-[#C8A96A]/20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content Column */}
            <div className="space-y-8 text-left">
              <div className="space-y-3">
                <span className="text-xs font-semibold tracking-widest text-[#C8A96A] uppercase block">Kaidikhana Gastronomy</span>
                <h2 className="text-4xl sm:text-5xl font-serif tracking-tight text-white leading-tight">
                  Fresh Food. <br />
                  <span className="font-serif italic text-[#C8A96A]">Authentic</span> Taste.
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#FAF8F4]/70 font-light leading-relaxed">
                Our premium in-house restaurant, Kaidikhana, serves freshly prepared dishes made with premium-grade ingredients in a meticulously clean, warm, and highly welcoming atmosphere. 
              </p>
              <p className="text-sm sm:text-base text-[#FAF8F4]/70 font-light leading-relaxed">
                From slow-cooked Dal Makhani, authentic Tandoori Paneer Tikka, to juicy butter chicken curries and freshly pressed mocktails—we completely avoid processed additives, presenting deep Indian, Chinese, and tandoori heritage freshly crafted on order.
              </p>

              {/* Attributes bullet list */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-2.5 text-xs text-[#FAF8F4]/80">
                  <div className="h-1.5 w-1.5 rounded-full bg-[#C8A96A]" />
                  <span>100% Freshly Sourced</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-[#FAF8F4]/80">
                  <div className="h-1.5 w-1.5 rounded-full bg-[#C8A96A]" />
                  <span>Sanitized & Open Kitchen</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-[#FAF8F4]/80">
                  <div className="h-1.5 w-1.5 rounded-full bg-[#C8A96A]" />
                  <span>Traditional Clay Tandoor</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-[#FAF8F4]/80">
                  <div className="h-1.5 w-1.5 rounded-full bg-[#C8A96A]" />
                  <span>Safe Family Dining Zone</span>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <button
                  onClick={() => onNavigateToPage("menu")}
                  id="restaurant-view-menu-btn"
                  className="px-7 py-3.5 bg-[#C8A96A] hover:bg-white hover:text-[#1C1C1C] text-[#1C1C1C] font-semibold tracking-wider text-xs uppercase rounded-lg transition-luxury shadow-lg cursor-pointer"
                >
                  View Full Menu
                </button>
                <button
                  onClick={() => onOpenBooking("table")}
                  id="restaurant-reserve-table-btn"
                  className="px-7 py-3.5 bg-transparent hover:bg-white/5 text-white border border-white/20 hover:border-[#C8A96A] font-semibold tracking-wider text-xs uppercase rounded-lg transition-luxury cursor-pointer"
                >
                  Reserve Table
                </button>
              </div>
            </div>

            {/* Right Photo Frame */}
            <div className="relative group cursor-pointer" onClick={() => onImageClick("https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=1200", "Delicious Indian specialties at Kaidikhana")}>
              <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-r from-[#C8A96A] to-transparent opacity-30 group-hover:opacity-60 blur transition duration-1000" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 h-[480px]">
                <img
                  id="restaurant-signature-img"
                  src="https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=1000"
                  alt="Fine Indian dining culinary spread"
                  className="w-full h-full object-cover group-hover:scale-105 transition-luxury duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-left">
                  <span className="text-[10px] font-mono tracking-widest text-[#C8A96A] uppercase block">Signature Taste</span>
                  <h4 className="text-lg font-serif font-medium text-white">Culinary Perfection, Freshly Ground</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. BANQUET HALL SECTION */}
      <section className="py-24 bg-[#FAF8F4] text-[#333333] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Image panel representation of event layouts */}
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden shadow-lg h-80 cursor-pointer" onClick={() => onImageClick("https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1200", "Indoor luxurious banquet seating arrangements")}>
                <img
                  src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=600"
                  alt="Indoor Banquet Hall arrangement"
                  className="w-full h-full object-cover hover:scale-102 transition-all"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-lg h-64 mt-16 cursor-pointer" onClick={() => onImageClick("https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=1200", "Outdoor garden lawn decoration for celebrations")}>
                <img
                  src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=600"
                  alt="Outdoor party decoration"
                  className="w-full h-full object-cover hover:scale-102 transition-all"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="col-span-2 rounded-xl overflow-hidden shadow-lg h-56 -mt-10 cursor-pointer" onClick={() => onImageClick("https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200", "Breathtaking celebration decors at Hotel The Vibez Inn")}>
                <img
                  src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1000"
                  alt="Luxury gathering setup"
                  className="w-full h-full object-cover hover:scale-102 transition-all"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Right text panel */}
            <div className="space-y-8 text-left">
              <div className="space-y-3">
                <span className="text-xs font-semibold tracking-widest text-[#C8A96A] uppercase block">Grand Occasions</span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif tracking-tight leading-tight">
                  Banquet Hall & Rooftop Gardens
                </h2>
              </div>
              <p className="text-sm sm:text-base text-gray-600 font-light leading-relaxed">
                Celebrate birthdays, anniversaries, family gatherings, corporate meetings, and special milestone occasions in our spacious banquet facilities designed to make every event absolutely memorable.
              </p>
              <p className="text-sm sm:text-base text-gray-600 font-light leading-relaxed">
                Offering a dual choice of a closed air-conditioned banquet hall or an outdoor rooftop pergola setting with magical string lights and balloon arches, we manage customization for catering, lighting layouts, and sound setups with utmost hospitality.
              </p>

              {/* Attributes lists */}
              <div className="grid grid-cols-2 gap-4 pb-4">
                <div className="p-3 bg-white rounded-lg border border-gray-100 flex items-center gap-3">
                  <Sparkles className="h-4 w-4 text-[#C8A96A]" />
                  <span className="text-xs text-gray-700 font-medium">Theme Decors</span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-gray-100 flex items-center gap-3">
                  <Users className="h-4 w-4 text-[#C8A96A]" />
                  <span className="text-xs text-gray-700 font-medium">Up to 250+ Guests</span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-gray-100 flex items-center gap-3">
                  <Utensils className="h-4 w-4 text-[#C8A96A]" />
                  <span className="text-xs text-gray-700 font-medium">Custom Buffet</span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-gray-100 flex items-center gap-3">
                  <Clock className="h-4 w-4 text-[#C8A96A]" />
                  <span className="text-xs text-gray-700 font-medium">Corporate Suites</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onOpenBooking("banquet")}
                  id="banquet-enquire-btn"
                  className="px-8 py-4 bg-[#1C1C1C] hover:bg-[#C8A96A] hover:text-[#1C1C1C] text-white text-xs font-semibold uppercase tracking-widest rounded-lg transition-luxury shadow-lg active:scale-95 cursor-pointer"
                >
                  Enquire Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: 7.5 INTERACTIVE TOUR & GALLERY SECTION */}
      <section className="py-24 bg-[#FAF8F4] text-[#333333] border-t border-[#C8A96A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-semibold tracking-widest text-[#C8A96A] uppercase block">Interactive Experience</span>
            <h2 className="text-3xl sm:text-4xl font-serif tracking-tight text-gray-900">Virtual Sanctuary Tour</h2>
            <p className="text-sm text-gray-500 font-light max-w-lg mx-auto leading-relaxed">
              Explore real-world inspired captures of Hotel The Vibez Inn. Tap any category to filter our bespoke spaces, or click an image for high-definition viewing.
            </p>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-6">
              {[
                { id: "all", label: "All Spaces" },
                { id: "stays", label: "Bespoke Stays" },
                { id: "dining", label: "Dine & Lounge" },
                { id: "celebrations", label: "Events & Celebrations" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setGalleryFilter(tab.id as any)}
                  className={`px-5 py-2 text-[10px] sm:text-xs font-semibold tracking-widest uppercase rounded-full transition-all cursor-pointer ${
                    galleryFilter === tab.id
                      ? "bg-[#1C1C1C] text-[#C8A96A] shadow-md"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-[#C8A96A] hover:text-[#C8A96A]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Filtered Bento Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-12 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {TOUR_SPACES.filter(space => galleryFilter === "all" || space.category === galleryFilter).map((space) => (
                <motion.div
                  key={space.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className={`${space.size} group relative overflow-hidden rounded-2xl shadow-md border border-black/[0.03] cursor-pointer bg-gray-100`}
                  onClick={() => onImageClick(space.image, space.title + " — " + space.desc)}
                >
                  <img
                    src={space.image}
                    alt={space.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-luxury duration-700"
                    referrerPolicy="no-referrer"
                  />
                  {/* Visual dark overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-60 group-hover:opacity-85 transition-luxury" />
                  
                  {/* Hover Content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 text-left transition-all duration-300">
                    <span className="text-[9px] font-mono tracking-widest text-[#C8A96A] uppercase mb-1">
                      {space.category === "stays" ? "Premium Stay" : space.category === "dining" ? "Gastronomy & Lounge" : "Milestone Event"}
                    </span>
                    <h3 className="text-lg sm:text-xl font-serif font-medium text-white group-hover:text-[#C8A96A] transition-colors">
                      {space.title}
                    </h3>
                    <p className="text-xs text-gray-300 mt-2 font-light leading-relaxed max-w-md opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      {space.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 8. GOOGLE REVIEWS SECTION */}
      <section className="py-24 bg-[#1C1C1C] text-[#FAF8F4] border-t border-[#C8A96A]/20 relative overflow-hidden">
        {/* Subtle decorative quote icon */}
        <div className="absolute right-12 top-12 text-white/[0.03] text-[200px] font-serif pointer-events-none select-none">
          “
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center space-y-4 mb-12">
            <span className="text-xs font-semibold tracking-widest text-[#C8A96A] uppercase block">Testimonials</span>
            <h2 className="text-3xl sm:text-4xl font-serif text-white">Whispers of Satisfaction</h2>
            <div className="flex items-center justify-center gap-2 text-sm text-[#C8A96A]">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="font-semibold text-white">4.5 / 5 Average Rating</span>
              <span className="text-[#FAF8F4]/50">| 638+ Verified Google Reviews</span>
            </div>
          </div>

          {/* Testimonial slider cards with motion animation */}
          <div className="relative min-h-[250px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReviewIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="glass-card-dark p-8 sm:p-10 rounded-2xl border border-[#C8A96A]/10 text-center space-y-6 max-w-2xl"
              >
                <p className="text-base sm:text-lg text-[#FAF8F4]/90 italic font-light leading-relaxed">
                  "{REVIEWS[activeReviewIndex].content}"
                </p>
                <div className="flex items-center justify-center gap-4">
                  <img
                    src={REVIEWS[activeReviewIndex].avatar}
                    alt={REVIEWS[activeReviewIndex].author}
                    className="w-12 h-12 rounded-full object-cover border border-[#C8A96A]/30 shadow-md"
                    referrerPolicy="no-referrer"
                  />
                  <div className="text-left">
                    <h4 className="text-sm font-semibold tracking-wider text-white">
                      {REVIEWS[activeReviewIndex].author}
                    </h4>
                    <span className="text-[10px] text-gray-400 font-mono">{REVIEWS[activeReviewIndex].date} • Verified Guest</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slide Arrows */}
            <div className="absolute left-0 right-0 -bottom-16 sm:bottom-auto sm:-left-16 sm:-right-16 flex justify-center sm:justify-between gap-4 sm:px-4">
              <button
                onClick={prevReview}
                id="prev-review-btn"
                className="p-3 rounded-full border border-white/10 hover:border-[#C8A96A] text-[#FAF8F4]/60 hover:text-[#C8A96A] hover:bg-white/5 transition-all cursor-pointer focus:outline-none"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={nextReview}
                id="next-review-btn"
                className="p-3 rounded-full border border-white/10 hover:border-[#C8A96A] text-[#FAF8F4]/60 hover:text-[#C8A96A] hover:bg-white/5 transition-all cursor-pointer focus:outline-none"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. INSTAGRAM SECTION */}
      <section className="py-24 bg-[#FAF8F4] text-[#333333]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-semibold tracking-widest text-[#C8A96A] uppercase block">Social Connection</span>
            <h2 className="text-3xl sm:text-4xl font-serif">Stories From The Gram</h2>
            <p className="text-sm text-gray-500 font-light">
              Follow us on Instagram to stay updated with daily menu arrivals, banquet decoration designs, and room stays.
            </p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              id="follow-insta-top-btn"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-[#C8A96A]/20 hover:border-[#C8A96A] text-[#C8A96A] rounded-full text-xs font-semibold tracking-wider uppercase transition-luxury hover:bg-[#FAF8F4] mt-2 cursor-pointer"
            >
              <Instagram className="h-4 w-4" />
              <span>@thevibezinnhotel</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {INSTAGRAM_FEED.map((post) => (
              <div
                key={post.id}
                className="group relative rounded-xl overflow-hidden shadow-md aspect-square bg-gray-100 border border-black/5 cursor-pointer"
                onClick={() => onImageClick(post.image, post.caption)}
              >
                <img
                  src={post.image}
                  alt="Instagram Post"
                  className="w-full h-full object-cover group-hover:scale-105 transition-luxury duration-500"
                  referrerPolicy="no-referrer"
                />
                {/* Hover overlay */}
                <div
                  id={`insta-overlay-${post.id}`}
                  className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition-luxury flex flex-col justify-between p-6"
                >
                  <div className="flex justify-end text-[#FAF8F4]/40">
                    <Instagram className="h-4 w-4 text-[#C8A96A]" />
                  </div>
                  <p className="text-xs text-[#FAF8F4]/90 font-light leading-relaxed line-clamp-4">
                    {post.caption}
                  </p>
                  <div className="flex items-center justify-between text-[10px] font-mono tracking-wider text-[#C8A96A]">
                    <span>{post.likes}</span>
                    <span className="flex items-center gap-1 hover:underline">
                      View Post <ExternalLink className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
