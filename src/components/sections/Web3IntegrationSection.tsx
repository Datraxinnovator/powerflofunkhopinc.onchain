'use client';

import React from 'react';
import { Music, Zap, Globe } from 'lucide-react';

const integrationFeatures = [
  {
    icon: Music,
    title: 'Decentralized Audio Hosting',
    description: 'Store and stream your music on IPFS with guaranteed availability',
  },
  {
    icon: Zap,
    title: 'Smart Contract Automation',
    description: 'Automated royalty splits and transparent revenue sharing',
  },
  {
    icon: Globe,
    title: 'Global Permissionless Access',
    description: 'Reach fans worldwide without geographic restrictions',
  },
];

export const Web3IntegrationSection: React.FC = () => {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold font-display text-white mb-6">
                Web2 to Web3 Seamless
                <span className="block text-gradient">Integration</span>
              </h2>
              <p className="text-xl text-gray-300 leading-relaxed">
                We've bridged the gap. PowerFloFunkHopInc.OnChain allows you to leverage
                the familiarity of Web2 social tools while harnessing the power of Web3
                decentralized finance.
              </p>
            </div>
            
            {/* Features list */}
            <div className="space-y-6">
              {integrationFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="flex items-start gap-4 p-4 rounded-lg bg-purple-500/5 border border-purple-500/10 hover:border-purple-400/30 transition-all duration-300"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-gray-400">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Right side - Visual element */}
          <div className="relative">
            <div className="relative w-full h-96 rounded-2xl bg-gradient-to-br from-amber-600/20 to-yellow-600/20 border border-amber-500/30 overflow-hidden">
              {/* Iconic Diamond Crown in center */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-40 h-40 rounded-full bg-gradient-to-r from-amber-500/20 to-yellow-500/20 flex items-center justify-center animate-pulse-slow backdrop-blur-sm border border-amber-400/30">
                  <svg
                    width="120"
                    height="120"
                    viewBox="0 0 40 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient id="iconicGoldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#fbbf24" />
                        <stop offset="50%" stopColor="#f59e0b" />
                        <stop offset="100%" stopColor="#d97706" />
                      </linearGradient>
                      <radialGradient id="iconicDiamondGradient" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#ffffff" />
                        <stop offset="30%" stopColor="#f8fafc" />
                        <stop offset="70%" stopColor="#e2e8f0" />
                        <stop offset="100%" stopColor="#cbd5e1" />
                      </radialGradient>
                      <filter id="iconicGlow">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                        <feMerge> 
                          <feMergeNode in="coloredBlur"/>
                          <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                      </filter>
                    </defs>
                    
                    {/* Crown shield base */}
                    <path
                      d="M8 32 L32 32 L30 28 L28 24 L26 20 L24 16 L20 8 L16 6 L12 8 L8 16 L10 20 L12 24 L14 28 Z"
                      fill="url(#iconicGoldGradient)"
                      stroke="#b45309"
                      strokeWidth="0.8"
                      filter="url(#iconicGlow)"
                    />
                    
                    {/* Crown points with curves */}
                    <path
                      d="M8 16 L12 8 L16 12 L20 4 L24 12 L28 8 L32 16 L30 20 L26 20 L24 16 L20 18 L16 16 L12 18 L10 20 L8 16 Z"
                      fill="url(#iconicGoldGradient)"
                      stroke="#b45309"
                      strokeWidth="0.5"
                      filter="url(#iconicGlow)"
                    />
                    
                    {/* Diamond points on crown tips */}
                    <circle cx="12" cy="8" r="2" fill="url(#iconicDiamondGradient)" filter="url(#iconicGlow)" />
                    <circle cx="20" cy="4" r="2.5" fill="url(#iconicDiamondGradient)" filter="url(#iconicGlow)" />
                    <circle cx="28" cy="8" r="2" fill="url(#iconicDiamondGradient)" filter="url(#iconicGlow)" />
                    
                    {/* Letter "F" in center with diamonds */}
                    <g transform="translate(16, 20)">
                      {/* F letter outline */}
                      <path
                        d="M-5 -8 L3 -8 L3 -5 L-2 -5 L-2 -1 L2 -1 L2 2 L-2 2 L-2 8 L-5 8 Z"
                        fill="url(#iconicGoldGradient)"
                        stroke="#b45309"
                        strokeWidth="0.3"
                        filter="url(#iconicGlow)"
                      />
                      
                      {/* Diamond studs on F */}
                      <circle cx="-3" cy="-6" r="0.6" fill="url(#iconicDiamondGradient)" filter="url(#iconicGlow)" />
                      <circle cx="-1" cy="-6" r="0.6" fill="url(#iconicDiamondGradient)" filter="url(#iconicGlow)" />
                      <circle cx="1" cy="-6" r="0.6" fill="url(#iconicDiamondGradient)" filter="url(#iconicGlow)" />
                      <circle cx="-3" cy="-3" r="0.6" fill="url(#iconicDiamondGradient)" filter="url(#iconicGlow)" />
                      <circle cx="-1" cy="-3" r="0.6" fill="url(#iconicDiamondGradient)" filter="url(#iconicGlow)" />
                      <circle cx="-3" cy="0" r="0.6" fill="url(#iconicDiamondGradient)" filter="url(#iconicGlow)" />
                      <circle cx="0" cy="0" r="0.6" fill="url(#iconicDiamondGradient)" filter="url(#iconicGlow)" />
                      <circle cx="-3" cy="3" r="0.6" fill="url(#iconicDiamondGradient)" filter="url(#iconicGlow)" />
                      <circle cx="-3" cy="6" r="0.6" fill="url(#iconicDiamondGradient)" filter="url(#iconicGlow)" />
                    </g>
                    
                    {/* Diamond border around crown */}
                    <circle cx="10" cy="16" r="1" fill="url(#iconicDiamondGradient)" opacity="0.9" filter="url(#iconicGlow)" />
                    <circle cx="14" cy="18" r="0.8" fill="url(#iconicDiamondGradient)" opacity="0.8" filter="url(#iconicGlow)" />
                    <circle cx="18" cy="18" r="0.8" fill="url(#iconicDiamondGradient)" opacity="0.8" filter="url(#iconicGlow)" />
                    <circle cx="22" cy="18" r="0.8" fill="url(#iconicDiamondGradient)" opacity="0.8" filter="url(#iconicGlow)" />
                    <circle cx="26" cy="18" r="0.8" fill="url(#iconicDiamondGradient)" opacity="0.8" filter="url(#iconicGlow)" />
                    <circle cx="30" cy="16" r="1" fill="url(#iconicDiamondGradient)" opacity="0.9" filter="url(#iconicGlow)" />
                    
                    {/* Sparkle effects */}
                    <g opacity="0.9">
                      <path d="M8 12 L10 14 L8 16 L6 14 Z" fill="#ffffff" filter="url(#iconicGlow)" />
                      <path d="M32 12 L34 14 L32 16 L30 14 Z" fill="#ffffff" filter="url(#iconicGlow)" />
                      <path d="M20 2 L22 4 L20 6 L18 4 Z" fill="#ffffff" filter="url(#iconicGlow)" />
                    </g>
                  </svg>
                </div>
              </div>
              
              {/* Floating diamond elements */}
              <div className="absolute top-8 left-8 w-4 h-4 bg-gradient-to-r from-amber-400 to-yellow-400 rounded-full animate-float opacity-80" />
              <div className="absolute top-16 right-12 w-3 h-3 bg-gradient-to-r from-white to-gray-200 rounded-full animate-float animation-delay-200 opacity-90" />
              <div className="absolute bottom-16 left-12 w-5 h-5 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full animate-float animation-delay-400 opacity-70" />
              <div className="absolute bottom-8 right-8 w-3 h-3 bg-gradient-to-r from-amber-300 to-yellow-300 rounded-full animate-float animation-delay-600 opacity-80" />
              
              {/* Additional sparkle effects */}
              <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full animate-pulse opacity-60" />
              <div className="absolute top-3/4 right-1/4 w-2 h-2 bg-white rounded-full animate-pulse animation-delay-400 opacity-60" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
