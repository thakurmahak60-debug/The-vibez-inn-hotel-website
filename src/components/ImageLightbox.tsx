import React, { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface ImageLightboxProps {
  images: { url: string; caption?: string }[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function ImageLightbox({ images, currentIndex, isOpen, onClose, onNavigate }: ImageLightboxProps) {
  
  // Handle keyboard events for premium navigation
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, currentIndex]);

  const handlePrev = () => {
    onNavigate((currentIndex - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    onNavigate((currentIndex + 1) % images.length);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4">
          {/* Black Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0A0A0A]/95 backdrop-blur-md"
          />

          {/* Close Button Top Right */}
          <button
            onClick={onClose}
            id="close-lightbox-btn"
            className="absolute top-6 right-6 z-50 p-3 rounded-full bg-[#1C1C1C]/60 text-[#FAF8F4]/80 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Controls Bar - Bottom-Centered or Left/Right */}
          <div className="relative w-full max-w-5xl flex items-center justify-center">
            {/* Left Button */}
            <button
              onClick={handlePrev}
              id="prev-lightbox-btn"
              className="absolute left-2 sm:left-4 z-50 p-3 rounded-full bg-[#1C1C1C]/60 text-[#C8A96A] hover:bg-[#C8A96A] hover:text-[#1C1C1C] transition-luxury cursor-pointer shadow-lg border border-[#C8A96A]/20"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Cinematic Image Frame */}
            <div className="flex flex-col items-center justify-center max-h-[80vh] max-w-full px-12 select-none">
              <motion.img
                key={currentIndex}
                src={images[currentIndex]?.url}
                alt={images[currentIndex]?.caption || "Gallery"}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="max-h-[70vh] max-w-full object-contain rounded-lg border border-white/5 shadow-2xl"
                referrerPolicy="no-referrer"
              />

              {images[currentIndex]?.caption && (
                <motion.p
                  key={`caption-${currentIndex}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 text-sm tracking-wider font-sans text-center text-[#FAF8F4]/80 max-w-md line-clamp-2"
                >
                  {images[currentIndex].caption}
                </motion.p>
              )}
            </div>

            {/* Right Button */}
            <button
              onClick={handleNext}
              id="next-lightbox-btn"
              className="absolute right-2 sm:right-4 z-50 p-3 rounded-full bg-[#1C1C1C]/60 text-[#C8A96A] hover:bg-[#C8A96A] hover:text-[#1C1C1C] transition-luxury cursor-pointer shadow-lg border border-[#C8A96A]/20"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Indicator text (e.g., 3 / 10) */}
          <div className="absolute bottom-6 text-xs font-mono tracking-widest text-[#FAF8F4]/50">
            {currentIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
