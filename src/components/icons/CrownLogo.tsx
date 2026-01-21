'use client';

import React from 'react';

interface CrownLogoProps {
  className?: string;
  size?: number;
}

export const CrownLogo: React.FC<CrownLogoProps> = ({ 
  className = '', 
  size = 32 
}) => {
  return (
    <div className={`inline-flex items-center ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="mr-3"
      >
        <defs>
          <linearGradient id="crownGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="50%" stopColor="#9333ea" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
        </defs>
        
        {/* Crown base */}
        <path
          d="M4 24h24v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2z"
          fill="url(#crownGradient)"
        />
        
        {/* Crown points */}
        <path
          d="M6 24l2-8 4 4 4-6 4 6 4-4 2 8H6z"
          fill="url(#crownGradient)"
          opacity="0.9"
        />
        
        {/* Crown gems */}
        <circle cx="16" cy="12" r="1.5" fill="#fbbf24" />
        <circle cx="10" cy="16" r="1" fill="#34d399" />
        <circle cx="22" cy="16" r="1" fill="#f87171" />
        <circle cx="8" cy="20" r="0.8" fill="#60a5fa" />
        <circle cx="24" cy="20" r="0.8" fill="#a78bfa" />
        
        {/* Crown highlights */}
        <path
          d="M8 24l1.5-6 3 3 3-4.5 3 4.5 3-3L23 24"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="0.5"
          fill="none"
        />
      </svg>
      
      <span className="text-xl font-bold font-display text-gradient">
        PowerFloFunkHopInc.OnChain
      </span>
    </div>
  );
};
