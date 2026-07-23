import React from "react";

interface LogoProps {
  className?: string;
  iconSize?: string;
  showText?: boolean;
  variant?: "light" | "dark" | "gold-green";
  showTagline?: boolean;
  layout?: "col" | "row";
}

export default function Logo({
  className = "",
  iconSize = "h-9 w-9",
  showText = true,
  variant = "light",
  showTagline = true,
  layout = "col"
}: LogoProps) {
  // SVG of the highly detailed luxury tree logo as seen in the image (symmetrical branches and rich gold leaf canopy)
  const renderTreeIcon = () => (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${iconSize} transition-all duration-300`}
    >
      {/* Roots and Trunk */}
      <path
        d="M50 85V58"
        stroke="#C8A96A"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Root flares */}
      <path
        d="M44 85C47 84 48 83 50 83C52 83 53 84 56 85"
        stroke="#C8A96A"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Primary Symmetrical Branches */}
      <path
        d="M50 74C44 71 39 65 37 57"
        stroke="#C8A96A"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M50 74C56 71 61 65 63 57"
        stroke="#C8A96A"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      <path
        d="M50 65C41 61 35 52 34 42"
        stroke="#C8A96A"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M50 65C59 61 65 52 66 42"
        stroke="#C8A96A"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      <path
        d="M50 56C44 49 41 39 41 29"
        stroke="#C8A96A"
        strokeWidth="2.0"
        strokeLinecap="round"
      />
      <path
        d="M50 56C56 49 59 39 59 29"
        stroke="#C8A96A"
        strokeWidth="2.0"
        strokeLinecap="round"
      />

      {/* Symmetrical pointed / round leaves forming the canopy */}
      {/* Top Center Leaf */}
      <path
        d="M50 16C50 16 47 21 50 25C53 21 50 16 50 16Z"
        fill="#C8A96A"
      />
      
      {/* Inner top leaves */}
      <circle cx="50" cy="33" r="3.2" fill="#C8A96A" />
      <circle cx="45" cy="24" r="3" fill="#C8A96A" />
      <circle cx="55" cy="24" r="3" fill="#C8A96A" />

      {/* Upper layer leaves */}
      <path d="M41 29C41 29 36 32 38 37C41 35 41 29 41 29Z" fill="#C8A96A" />
      <path d="M59 29C59 29 64 32 62 37C59 35 59 29 59 29Z" fill="#C8A96A" />
      
      <circle cx="35" cy="29" r="2.8" fill="#C8A96A" />
      <circle cx="65" cy="29" r="2.8" fill="#C8A96A" />

      {/* Middle layer leaves */}
      <path d="M34 42C34 42 28 44 29 50C33 48 34 42 34 42Z" fill="#C8A96A" />
      <path d="M66 42C66 42 72 44 71 50C67 48 66 42 66 42Z" fill="#C8A96A" />

      <circle cx="28" cy="38" r="3" fill="#C8A96A" />
      <circle cx="72" cy="38" r="3" fill="#C8A96A" />
      
      <circle cx="42" cy="45" r="3" fill="#C8A96A" />
      <circle cx="58" cy="45" r="3" fill="#C8A96A" />

      {/* Lower layer leaves */}
      <path d="M37 57C37 57 31 59 31 65C36 64 37 57 37 57Z" fill="#C8A96A" />
      <path d="M63 57C63 57 69 59 69 65C64 64 63 57 63 57Z" fill="#C8A96A" />

      <circle cx="31" cy="52" r="3" fill="#C8A96A" />
      <circle cx="69" cy="52" r="3" fill="#C8A96A" />

      {/* Outermost lower accents */}
      <circle cx="24" cy="48" r="2.5" fill="#C8A96A" />
      <circle cx="76" cy="48" r="2.5" fill="#C8A96A" />
    </svg>
  );

  // Background style classes based on variant selection
  let containerBg = "";
  let textPrimary = "";
  let textSecondary = "";

  if (variant === "gold-green") {
    containerBg = "bg-[#06231C] border border-[#C8A96A]/20 p-6 rounded-xl shadow-2xl";
    textPrimary = "text-[#FAF8F4]";
    textSecondary = "text-[#C8A96A]";
  } else if (variant === "dark") {
    containerBg = "bg-[#1C1C1C] border border-white/5 p-4 rounded-xl";
    textPrimary = "text-white";
    textSecondary = "text-[#C8A96A]";
  } else {
    // light variant / transparent default with luxury feel
    containerBg = "bg-transparent";
    textPrimary = "text-white";
    textSecondary = "text-[#C8A96A]";
  }

  const isRow = layout === "row";

  return (
    <div className={`flex ${isRow ? "flex-row items-center justify-start text-left gap-3" : "flex-col items-center justify-center text-center"} ${containerBg} ${className}`}>
      {/* Symmetrical tree icon */}
      <div className="relative group-hover:scale-105 transition-transform duration-300 flex-shrink-0">
        {renderTreeIcon()}
      </div>

      {showText && (
        <div className={`flex flex-col ${isRow ? "items-start text-left" : "items-center"}`}>
          {/* THE VIBEZ INN Serif font */}
          <h1 className={`text-sm sm:text-base font-serif font-semibold tracking-[0.2em] uppercase leading-none ${textPrimary}`}>
            THE VIBEZ INN
          </h1>
          
          {showTagline && (
            <div className="flex items-center gap-1.5 mt-1.5">
              <span className={`text-[8px] sm:text-[9px] font-mono tracking-[0.2em] uppercase font-medium ${textSecondary}`}>
                STAY
              </span>
              <span className="h-1 w-1 rounded-full bg-[#C8A96A]/60" />
              <span className={`text-[8px] sm:text-[9px] font-mono tracking-[0.2em] uppercase font-medium ${textSecondary}`}>
                DINE
              </span>
              <span className="h-1 w-1 rounded-full bg-[#C8A96A]/60" />
              <span className={`text-[8px] sm:text-[9px] font-mono tracking-[0.2em] uppercase font-medium ${textSecondary}`}>
                VIBE
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
