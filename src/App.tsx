import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Menu, X, Phone, MapPin, Mail, Clock, Compass, 
  Heart, Sparkles, Star, Instagram, Award, ShieldCheck, 
  ExternalLink, CalendarDays, ChevronRight
} from "lucide-react";

import HomeView from "./components/HomeView";
import MenuView from "./components/MenuView";
import AboutView from "./components/AboutView";
import VisitView from "./components/VisitView";
import BookingModal from "./components/BookingModal";
import ImageLightbox from "./components/ImageLightbox";
import FloatingWidgets from "./components/FloatingWidgets";
import Logo from "./components/Logo";

const GALLERY_IMAGES = [
  { url: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=1200", caption: "The Vibez - Entrance Facade at Night with premium architectural uplighting" },
  { url: "https://images.unsplash.com/photo-1525610553991-2bede1a236e2?auto=format&fit=crop&q=80&w=1200", caption: "Kaidikhana - Rooftop Pergola Dining setup with glowing Edison bulbs" },
  { url: "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?auto=format&fit=crop&q=80&w=1200", caption: "Vibez Lounge & Club - Chic nightlife hotspot with plush sofas and custom neon design" },
  { url: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=1200", caption: "Executive Room - Premium bedroom suite with warm wood accents and twin armchairs" },
  { url: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=1200", caption: "Rooftop Terrace - Custom birthday event balloon setup under warm night lighting" },
  { url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200", caption: "Rooftop Garden - Aerial panoramic view of the lush, vine-wrapped pillars and dining tables" },
  { url: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=1200", caption: "The Vibez Garden Roof Pub - Tree decorated in fairy lights with hanging porch lanterns" },
  { url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1200", caption: "Luxury Corridors - Premium hotel corridor entryways lit with custom neon design" }
];

export default function App() {
  // Page routing
  const [activePage, setActivePage] = useState<"home" | "menu" | "about" | "visit">("home");

  // Loading Screen
  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);

  // Modals and galleries
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingType, setBookingType] = useState<"room" | "table" | "banquet">("room");
  const [bookingRoomId, setBookingRoomId] = useState("");

  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxImages, setLightboxImages] = useState<{ url: string; caption?: string }[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Navigation transitions & scroll changes
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Custom Cursor
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [cursorHovered, setCursorHovered] = useState(false);

  // Preloader progress bar simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        const diff = Math.random() * 20;
        return Math.min(prev + diff, 100);
      });
    }, 120);
    return () => clearInterval(interval);
  }, []);

  // Track scrolling to modify navbar styling dynamically
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Custom Desktop Cursor tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target &&
        (target.tagName === "BUTTON" ||
          target.tagName === "A" ||
          target.closest("button") ||
          target.closest("a") ||
          target.classList.contains("cursor-pointer"))
      ) {
        setCursorHovered(true);
      } else {
        setCursorHovered(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  // Handles clicking any gallery image across the site
  const handleImageClick = (url: string, caption: string) => {
    const matchedIndex = GALLERY_IMAGES.findIndex((g) => g.url === url);
    if (matchedIndex !== -1) {
      setLightboxImages(GALLERY_IMAGES);
      setLightboxIndex(matchedIndex);
    } else {
      setLightboxImages([{ url, caption }]);
      setLightboxIndex(0);
    }
    setIsLightboxOpen(true);
  };

  // Triggers booking modal with custom pre-configured types
  const handleOpenBooking = (type: "room" | "table" | "banquet", roomId = "") => {
    setBookingType(type);
    setBookingRoomId(roomId);
    setIsBookingOpen(true);
  };

  const handlePageChange = (page: "home" | "menu" | "about" | "visit") => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const directionLink = "https://maps.google.com/?q=Hotel+The+Vibez+Inn+Besides+Kaidikhana+Ring+Road+Tilhari+Jabalpur+Madhya+Pradesh+482021";

  return (
    <div className="relative min-h-screen bg-[#FAF8F4] text-[#333333] font-sans antialiased overflow-x-hidden pb-12 sm:pb-0">
      
      {/* A. LUXURY PRELOADER */}
      <AnimatePresence>
        {loading && (
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            id="global-preloader"
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1C1C1C] text-white"
          >
            <div className="space-y-6 text-center max-w-sm px-6">
              {/* Premium Symmetrical Logo with Forest Green Background Circular Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="mx-auto"
              >
                <Logo
                  variant="gold-green"
                  iconSize="h-16 w-16"
                  className="p-8 rounded-full border border-[#C8A96A]/20 scale-105 shadow-xl shadow-black/40"
                  showTagline={true}
                />
              </motion.div>

              {/* Progress Line */}
              <div className="w-44 h-[2px] bg-white/10 rounded-full overflow-hidden mx-auto">
                <div
                  className="h-full bg-gradient-to-r from-[#C8A96A] via-[#E2D1B2] to-[#C8A96A] transition-all duration-100"
                  style={{ width: `${loadingProgress}%` }}
                />
              </div>
              <span className="text-[10px] font-mono text-gray-500 block">
                Loading Sanctuary {Math.floor(loadingProgress)}%
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* B. PREMIUM CUSTOM CURSOR (DESKTOP) */}
      <div
        className="hidden md:block fixed pointer-events-none z-[99] transition-all duration-75 ease-out rounded-full border border-[#C8A96A] -translate-x-1/2 -translate-y-1/2"
        style={{
          left: mousePos.x,
          top: mousePos.y,
          width: cursorHovered ? "44px" : "18px",
          height: cursorHovered ? "44px" : "18px",
          backgroundColor: cursorHovered ? "rgba(200, 169, 106, 0.08)" : "transparent",
        }}
      />

      {/* C. STICKY GLASSMORPHISM NAVBAR */}
      <nav
        id="sticky-navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-luxury ${
          scrolled ? "glass-nav-scrolled py-3" : "glass-nav py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Brand Logo */}
          <button
            onClick={() => handlePageChange("home")}
            id="nav-logo"
            className="flex items-center text-left group cursor-pointer focus:outline-none"
          >
            <Logo
              layout="row"
              iconSize="h-8 w-8 sm:h-9 sm:w-9"
              showText={true}
              showTagline={true}
              variant="light"
              className="group-hover:opacity-90 transition-opacity"
            />
          </button>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-widest text-[#FAF8F4]/80">
            <button
              onClick={() => handlePageChange("home")}
              id="desktop-nav-home"
              className={`hover:text-[#C8A96A] transition-colors cursor-pointer ${
                activePage === "home" ? "text-[#C8A96A] font-bold" : ""
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handlePageChange("menu")}
              id="desktop-nav-menu"
              className={`hover:text-[#C8A96A] transition-colors cursor-pointer ${
                activePage === "menu" ? "text-[#C8A96A] font-bold" : ""
              }`}
            >
              Menu
            </button>
            <button
              onClick={() => handlePageChange("about")}
              id="desktop-nav-about"
              className={`hover:text-[#C8A96A] transition-colors cursor-pointer ${
                activePage === "about" ? "text-[#C8A96A] font-bold" : ""
              }`}
            >
              About Us
            </button>
            <button
              onClick={() => handlePageChange("visit")}
              id="desktop-nav-visit"
              className={`hover:text-[#C8A96A] transition-colors cursor-pointer ${
                activePage === "visit" ? "text-[#C8A96A] font-bold" : ""
              }`}
            >
              Visit Us
            </button>
          </div>

          {/* Booking Trigger / Mobile Menu */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleOpenBooking("room")}
              id="nav-book-stay-btn"
              className="hidden md:block px-5 py-2.5 bg-[#C8A96A] hover:bg-[#A5874E] text-[#1C1C1C] font-semibold text-[10px] uppercase tracking-widest rounded transition-luxury active:scale-95 cursor-pointer"
            >
              Book Now
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle-btn"
              className="md:hidden p-2 rounded-lg border border-white/10 hover:border-[#C8A96A]/50 text-white transition-all cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* D. MOBILE NAVIGATION OVERLAY */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            id="mobile-navigation-drawer"
            className="fixed inset-0 z-30 pt-20 px-6 pb-8 bg-[#121212]/95 backdrop-blur-lg flex flex-col justify-between"
          >
            <div className="space-y-6 pt-10 text-left">
              <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-[#C8A96A] block">Navigation</span>
              <div className="flex flex-col gap-6 text-2xl font-serif text-white">
                <button
                  onClick={() => handlePageChange("home")}
                  id="mobile-nav-home"
                  className={`text-left hover:text-[#C8A96A] transition-colors ${
                    activePage === "home" ? "text-[#C8A96A] italic" : ""
                  }`}
                >
                  Home
                </button>
                <button
                  onClick={() => handlePageChange("menu")}
                  id="mobile-nav-menu"
                  className={`text-left hover:text-[#C8A96A] transition-colors ${
                    activePage === "menu" ? "text-[#C8A96A] italic" : ""
                  }`}
                >
                  Restaurant Menu
                </button>
                <button
                  onClick={() => handlePageChange("about")}
                  id="mobile-nav-about"
                  className={`text-left hover:text-[#C8A96A] transition-colors ${
                    activePage === "about" ? "text-[#C8A96A] italic" : ""
                  }`}
                >
                  Our Philosophy
                </button>
                <button
                  onClick={() => handlePageChange("visit")}
                  id="mobile-nav-visit"
                  className={`text-left hover:text-[#C8A96A] transition-colors ${
                    activePage === "visit" ? "text-[#C8A96A] italic" : ""
                  }`}
                >
                  Find & Visit Us
                </button>
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t border-white/5">
              <button
                onClick={() => { handleOpenBooking("room"); setMobileMenuOpen(false); }}
                id="mobile-nav-book-now-btn"
                className="w-full py-3.5 bg-[#C8A96A] text-[#121212] font-semibold tracking-wider text-xs uppercase rounded-xl text-center block"
              >
                Inquire Stay / Table
              </button>
              <div className="flex justify-center gap-4 text-xs text-white/50 pt-2 font-mono">
                <span>+91 70892 41199</span>
                <span>•</span>
                <span>Jabalpur, MP</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* E. CORE ACTIVE VIEWS with animation transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activePage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="min-h-screen"
        >
          {activePage === "home" && (
            <HomeView
              onNavigateToPage={handlePageChange}
              onOpenBooking={handleOpenBooking}
              onImageClick={handleImageClick}
            />
          )}

          {activePage === "menu" && <MenuView />}

          {activePage === "about" && (
            <AboutView
              onOpenBooking={handleOpenBooking}
              onImageClick={handleImageClick}
            />
          )}

          {activePage === "visit" && <VisitView />}
        </motion.div>
      </AnimatePresence>

      {/* F. MASTER COHESIVE GLOBAL FOOTER */}
      <footer className="bg-[#1C1C1C] text-[#FAF8F4] border-t border-[#C8A96A]/20 pt-20 pb-12 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/5">
            
            {/* Column 1: Brand logo and info */}
            <div className="md:col-span-4 space-y-6">
              <Logo
                layout="col"
                variant="dark"
                iconSize="h-12 w-12"
                showText={true}
                showTagline={true}
                className="!items-start !text-left !p-0 !bg-transparent border-none shadow-none"
              />
              <p className="text-xs text-gray-400 font-light leading-relaxed max-w-sm pt-2">
                A premium women-owned boutique hotel and restaurant in Tilhari, Jabalpur, offering luxury stays, authentic clay-oven dining, and custom banquet installations with absolute comfort and safe guidelines.
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 w-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#C8A96A] hover:bg-[#C8A96A]/10 transition-all cursor-pointer"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href="https://whatsapp.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 w-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-green-500 hover:bg-green-500/10 transition-all cursor-pointer"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="md:col-span-2 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#C8A96A]">Quick Navigation</h4>
              <ul className="space-y-2.5 text-xs text-gray-400 font-light">
                <li>
                  <button onClick={() => handlePageChange("home")} className="hover:text-white transition-colors cursor-pointer">
                    Home Sanctuary
                  </button>
                </li>
                <li>
                  <button onClick={() => handlePageChange("menu")} className="hover:text-white transition-colors cursor-pointer">
                    Kaidikhana Menu
                  </button>
                </li>
                <li>
                  <button onClick={() => handlePageChange("about")} className="hover:text-white transition-colors cursor-pointer">
                    Our story & Philosophy
                  </button>
                </li>
                <li>
                  <button onClick={() => handlePageChange("visit")} className="hover:text-white transition-colors cursor-pointer">
                    Find / Locate Us
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact & Hours */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#C8A96A]">Contact Info & Hours</h4>
              <ul className="space-y-3.5 text-xs text-gray-400 font-light">
                <li className="flex gap-2.5 items-start">
                  <MapPin className="h-4 w-4 text-[#C8A96A] shrink-0 mt-0.5" />
                  <span>Besides Kaidikhana, Ring Road, Tilhari, Jabalpur, MP 482021</span>
                </li>
                <li className="flex gap-2.5 items-center">
                  <Phone className="h-4 w-4 text-[#C8A96A] shrink-0" />
                  <a href="tel:+917089241199" className="hover:text-white transition-colors">
                    +91 70892 41199
                  </a>
                </li>
                <li className="flex gap-2.5 items-start">
                  <Clock className="h-4 w-4 text-[#C8A96A] shrink-0 mt-0.5" />
                  <span>
                    <strong>Stay:</strong> Open 24 Hours <br />
                    <strong>Dine:</strong> 11 AM - 11:30 PM Daily
                  </span>
                </li>
              </ul>
            </div>

            {/* Column 4: Location redirection & action */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#C8A96A]">Location Guide</h4>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                We are situated right next to Jabalpur's Kaidikhana. Click below to launch standard GPS navigation.
              </p>
              <a
                href={directionLink}
                target="_blank"
                rel="noopener noreferrer"
                id="footer-maps-btn"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C8A96A] hover:bg-[#A5874E] text-[#1C1C1C] font-semibold text-[10px] uppercase tracking-widest rounded transition-luxury cursor-pointer"
              >
                <span>Navigate on Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

          </div>

          {/* Sub footer */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] text-gray-500 font-mono">
            <p>© 2026 Hotel The Vibez Inn. Handcrafted with pride in Jabalpur.</p>
            <div className="flex gap-4">
              <span className="hover:text-[#FAF8F4]/80 cursor-pointer transition-all">Privacy Policy</span>
              <span>•</span>
              <span className="hover:text-[#FAF8F4]/80 cursor-pointer transition-all">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>

      {/* G. FLOATING CALL, WHATSAPP, AI CONCIERGE, AND SCROLL CONTROLS */}
      <FloatingWidgets onOpenBooking={(type) => handleOpenBooking(type || "room")} />

      {/* H. BOOKING ENQUIRY MODAL POPUP */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialType={bookingType}
        initialRoomId={bookingRoomId}
      />

      {/* I. COHESIVE SLIDER IMAGE LIGHTBOX POPUP */}
      <ImageLightbox
        images={lightboxImages}
        currentIndex={lightboxIndex}
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        onNavigate={(newIdx) => setLightboxIndex(newIdx)}
      />

    </div>
  );
}
