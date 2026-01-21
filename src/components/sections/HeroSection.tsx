'use client';

import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import Link from 'next/link';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background particles */}
      <div className="particles">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 text-center">
        {/* Evolution badge */}
        <div className="mb-8 inline-flex items-center rounded-full bg-purple-500/10 px-6 py-2 text-sm font-medium text-purple-300 ring-1 ring-purple-500/20">
          <span className="text-purple-400 font-semibold">THE EVOLUTION OF FUNKHOP-INC</span>
        </div>
        
        {/* Main heading */}
        <h1 className="hero-text text-center mb-6">
          <span className="block text-white">POWER FLO</span>
          <span className="block text-gradient">ON-CHAIN</span>
        </h1>
        
        {/* Subtitle */}
        <p className="mx-auto max-w-3xl text-xl leading-8 text-gray-300 mb-12">
          Empowering the next generation of creators through decentralized
          systems. Transparent, secure, and built for the community.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link
            href="/create"
            className="btn-primary flex items-center gap-2 text-lg px-8 py-4"
          >
            Start Creating
            <ArrowRight size={20} />
          </Link>
          
          <Link
            href="/marketplace"
            className="btn-secondary flex items-center gap-2 text-lg px-8 py-4"
          >
            <Play size={20} />
            Explore Marketplace
          </Link>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-purple-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-purple-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-dark-900/50 pointer-events-none" />
    </section>
  );
};
