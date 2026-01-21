'use client';

import React from 'react';

interface CrownLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

export const CrownLogo: React.FC<CrownLogoProps> = ({ 
  className = '', 
  size = 32,
  showText = true
}) => {
  return (
    <div className={`inline-flex items-center ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={showText ? "mr-3" : ""}
      >
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
          <radialGradient id="diamondGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="30%" stopColor="#f8fafc" />
            <stop offset="70%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Crown shield base */}
        <path
          d="M8 32 L32 32 L30 28 L28 24 L26 20 L24 16 L20 8 L16 6 L12 8 L8 16 L10 20 L12 24 L14 28 Z"
          fill="url(#goldGradient)"
          stroke="#b45309"
          strokeWidth="0.5"
        />
        
        {/* Crown points with curves */}
        <path
          d="M8 16 L12 8 L16 12 L20 4 L24 12 L28 8 L32 16 L30 20 L26 20 L24 16 L20 18 L16 16 L12 18 L10 20 L8 16 Z"
          fill="url(#goldGradient)"
          stroke="#b45309"
          strokeWidth="0.3"
        />
        
        {/* Diamond points on crown tips */}
        <circle cx="12" cy="8" r="1.5" fill="url(#diamondGradient)" filter="url(#glow)" />
        <circle cx="20" cy="4" r="2" fill="url(#diamondGradient)" filter="url(#glow)" />
        <circle cx="28" cy="8" r="1.5" fill="url(#diamondGradient)" filter="url(#glow)" />
        
        {/* Letter "F" in center with diamonds */}
        <g transform="translate(16, 20)">
          {/* F letter outline */}
          <path
            d="M-4 -6 L2 -6 L2 -4 L-2 -4 L-2 -1 L1 -1 L1 1 L-2 1 L-2 6 L-4 6 Z"
            fill="url(#goldGradient)"
            stroke="#b45309"
            strokeWidth="0.2"
          />
          
          {/* Diamond studs on F */}
          <circle cx="-3" cy="-5" r="0.4" fill="url(#diamondGradient)" />
          <circle cx="-1" cy="-5" r="0.4" fill="url(#diamondGradient)" />
          <circle cx="1" cy="-5" r="0.4" fill="url(#diamondGradient)" />
          <circle cx="-3" cy="-3" r="0.4" fill="url(#diamondGradient)" />
          <circle cx="-1" cy="-3" r="0.4" fill="url(#diamondGradient)" />
          <circle cx="-3" cy="0" r="0.4" fill="url(#diamondGradient)" />
          <circle cx="0" cy="0" r="0.4" fill="url(#diamondGradient)" />
          <circle cx="-3" cy="2" r="0.4" fill="url(#diamondGradient)" />
          <circle cx="-3" cy="4" r="0.4" fill="url(#diamondGradient)" />
        </g>
        
        {/* Diamond border around crown */}
        <circle cx="10" cy="16" r="0.8" fill="url(#diamondGradient)" opacity="0.9" />
        <circle cx="14" cy="18" r="0.6" fill="url(#diamondGradient)" opacity="0.8" />
        <circle cx="18" cy="18" r="0.6" fill="url(#diamondGradient)" opacity="0.8" />
        <circle cx="22" cy="18" r="0.6" fill="url(#diamondGradient)" opacity="0.8" />
        <circle cx="26" cy="18" r="0.6" fill="url(#diamondGradient)" opacity="0.8" />
        <circle cx="30" cy="16" r="0.8" fill="url(#diamondGradient)" opacity="0.9" />
        
        <circle cx="12" cy="22" r="0.5" fill="url(#diamondGradient)" opacity="0.7" />
        <circle cx="16" cy="24" r="0.5" fill="url(#diamondGradient)" opacity="0.7" />
        <circle cx="20" cy="24" r="0.5" fill="url(#diamondGradient)" opacity="0.7" />
        <circle cx="24" cy="24" r="0.5" fill="url(#diamondGradient)" opacity="0.7" />
        <circle cx="28" cy="22" r="0.5" fill="url(#diamondGradient)" opacity="0.7" />
        
        <circle cx="14" cy="26" r="0.4" fill="url(#diamondGradient)" opacity="0.6" />
        <circle cx="18" cy="28" r="0.4" fill="url(#diamondGradient)" opacity="0.6" />
        <circle cx="22" cy="28" r="0.4" fill="url(#diamondGradient)" opacity="0.6" />
        <circle cx="26" cy="26" r="0.4" fill="url(#diamondGradient)" opacity="0.6" />
        
        {/* Sparkle effects */}
        <g opacity="0.8">
          <path d="M8 12 L9 13 L8 14 L7 13 Z" fill="#ffffff" />
          <path d="M32 12 L33 13 L32 14 L31 13 Z" fill="#ffffff" />
          <path d="M20 2 L21 3 L20 4 L19 3 Z" fill="#ffffff" />
        </g>
      </svg>
      
      {showText && (
        <span className="text-xl font-bold font-display text-gradient">
          PowerFloFunkHopInc.OnChain
        </span>
      )}
    </div>
  );
};
