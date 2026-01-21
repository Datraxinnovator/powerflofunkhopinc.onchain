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
            <div className="relative w-full h-96 rounded-2xl bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-purple-500/30 overflow-hidden">
              {/* Crown logo in center */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center animate-pulse-slow">
                  <svg
                    width="64"
                    height="64"
                    viewBox="0 0 32 32"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient id="crownGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#fbbf24" />
                        <stop offset="50%" stopColor="#f59e0b" />
                        <stop offset="100%" stopColor="#d97706" />
                      </linearGradient>
                    </defs>
                    
                    {/* Crown base */}
                    <path
                      d="M4 24h24v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2z"
                      fill="url(#crownGradient2)"
                    />
                    
                    {/* Crown points */}
                    <path
                      d="M6 24l2-8 4 4 4-6 4 6 4-4 2 8H6z"
                      fill="url(#crownGradient2)"
                      opacity="0.9"
                    />
                    
                    {/* Crown gems */}
                    <circle cx="16" cy="12" r="1.5" fill="#fbbf24" />
                    <circle cx="10" cy="16" r="1" fill="#34d399" />
                    <circle cx="22" cy="16" r="1" fill="#f87171" />
                    <circle cx="8" cy="20" r="0.8" fill="#60a5fa" />
                    <circle cx="24" cy="20" r="0.8" fill="#a78bfa" />
                  </svg>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute top-8 left-8 w-4 h-4 bg-purple-400 rounded-full animate-float" />
              <div className="absolute top-16 right-12 w-3 h-3 bg-blue-400 rounded-full animate-float animation-delay-200" />
              <div className="absolute bottom-16 left-12 w-5 h-5 bg-pink-400 rounded-full animate-float animation-delay-400" />
              <div className="absolute bottom-8 right-8 w-3 h-3 bg-green-400 rounded-full animate-float animation-delay-600" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
