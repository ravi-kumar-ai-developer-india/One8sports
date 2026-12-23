import React from 'react';

interface One8LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
  onClick?: () => void;
}

export default function One8Logo({
  size = 'md',
  showWordmark = true,
  className = '',
  onClick
}: One8LogoProps) {
  const iconSize = size === 'sm' ? 26 : size === 'lg' ? 42 : 32;
  const textClass = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-2xl' : 'text-lg';
  const num8Class = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-3xl' : 'text-xl';

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center gap-2 select-none ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {/* Original One8Sports Athletic Vector Emblem */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-200 hover:scale-105"
        aria-label="One8Sports Logo"
      >
        <defs>
          {/* Special 6-Color Gradient (Red, Orange, Yellow, Green, Blue, Purple) */}
          <linearGradient id="one8SixColorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF3B30" />
            <stop offset="20%" stopColor="#F97316" />
            <stop offset="40%" stopColor="#FACC15" />
            <stop offset="60%" stopColor="#059669" />
            <stop offset="80%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>

          {/* Inner Core Glow */}
          <radialGradient id="ringGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#080D18" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Dynamic Circular Orbit Ring with 6-Colour Gradient (Red, Orange, Yellow, Green, Blue, Purple) */}
        <circle cx="24" cy="24" r="22" fill="url(#ringGlow)" />
        <circle
          cx="24"
          cy="24"
          r="20.5"
          stroke="url(#one8SixColorGrad)"
          strokeWidth="2.6"
          strokeDasharray="110 20"
          strokeLinecap="round"
        />

        {/* Athletic Accent Notch (Yellow Spark) */}
        <circle cx="38" cy="13" r="2.8" fill="#FACC15" />

        {/* Speed Track Accent Arc with 6-Colour Gradient */}
        <path
          d="M 10 32 A 18 18 0 0 0 34 38"
          stroke="url(#one8SixColorGrad)"
          strokeWidth="1.75"
          strokeLinecap="round"
          opacity="0.85"
        />

        {/* Athletic Number '8' (Double-Loop Geometry) - High Contrast Clean White */}
        {/* Upper Loop of '8' */}
        <path
          d="M 24 12 C 20.2 12 17.5 14.5 17.5 18 C 17.5 21 20 22.8 24 24 C 28 22.8 30.5 21 30.5 18 C 30.5 14.5 27.8 12 24 12 Z"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Lower Loop of '8' */}
        <path
          d="M 24 24 C 19 25.2 16 27.8 16 31.8 C 16 36 19.5 39 24 39 C 28.5 39 32 36 32 31.8 C 32 27.8 29 25.2 24 24 Z"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Central Intersect Node Accent */}
        <circle cx="24" cy="24" r="2" fill="#FACC15" />
      </svg>

      {/* Typography Wordmark: Letter-by-Letter Gradient Colours */}
      {showWordmark && (
        <div className="flex items-baseline tracking-tight font-display font-extrabold leading-none">
          {/* 'o' (first letter): Red gradient */}
          <span
            className={`${textClass} font-black inline-block bg-gradient-to-br from-[#FF3B30] to-[#FF1744] bg-clip-text text-transparent`}
          >
            o
          </span>
          {/* 'n': Royal blue gradient */}
          <span
            className={`${textClass} font-black inline-block bg-gradient-to-br from-[#2563EB] to-[#60A5FA] bg-clip-text text-transparent`}
          >
            n
          </span>
          {/* 'e': Red gradient */}
          <span
            className={`${textClass} font-black inline-block bg-gradient-to-br from-[#FF3B30] to-[#FF1744] bg-clip-text text-transparent`}
          >
            e
          </span>

          {/* '8': Special multicolour gradient using all six colours (Red, Orange, Yellow, Green, Blue, Purple) */}
          <span
            className={`${num8Class} font-black italic px-0.5 inline-block leading-none`}
            style={{
              backgroundImage: 'linear-gradient(135deg, #FF3B30 0%, #F97316 20%, #FACC15 40%, #059669 60%, #2563EB 80%, #7C3AED 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            8
          </span>

          {/* 's': Green gradient */}
          <span
            className={`${textClass} font-black inline-block bg-gradient-to-br from-[#059669] to-[#34D399] bg-clip-text text-transparent`}
          >
            s
          </span>
          {/* 'p': Purple gradient */}
          <span
            className={`${textClass} font-black inline-block bg-gradient-to-br from-[#7C3AED] to-[#C084FC] bg-clip-text text-transparent`}
          >
            p
          </span>
          {/* 'o' (second o): Navy blue gradient */}
          <span
            className={`${textClass} font-black inline-block bg-gradient-to-br from-[#1E3A8A] via-[#2563EB] to-[#60A5FA] bg-clip-text text-transparent`}
          >
            o
          </span>
          {/* 'r': Yellow/gold gradient */}
          <span
            className={`${textClass} font-black inline-block bg-gradient-to-br from-[#FACC15] to-[#F59E0B] bg-clip-text text-transparent`}
          >
            r
          </span>
          {/* 't': Pink gradient */}
          <span
            className={`${textClass} font-black inline-block bg-gradient-to-br from-[#EC4899] to-[#F472B6] bg-clip-text text-transparent`}
          >
            t
          </span>
          {/* 's' (final letter): Cyan/blue gradient */}
          <span
            className={`${textClass} font-black inline-block bg-gradient-to-br from-[#06B6D4] to-[#38BDF8] bg-clip-text text-transparent`}
          >
            s
          </span>
        </div>
      )}
    </div>
  );
}
