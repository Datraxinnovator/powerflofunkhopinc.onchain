'use client';

import React from 'react';
import Link from 'next/link';
import { CrownLogo } from '@/components/icons/CrownLogo';
import { Twitter, Github, MessageCircle } from 'lucide-react';

const socialLinks = [
  {
    name: 'Twitter',
    href: 'https://twitter.com/powerflofunkhop',
    icon: Twitter,
  },
  {
    name: 'Discord',
    href: 'https://discord.gg/powerflofunkhop',
    icon: MessageCircle,
  },
  {
    name: 'Github',
    href: 'https://github.com/powerflofunkhop',
    icon: Github,
  },
];

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-purple-500/20 bg-dark-900/50 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
          {/* Logo and description */}
          <div className="flex flex-col items-center lg:items-start">
            <CrownLogo size={36} />
            <p className="mt-4 text-sm text-gray-400 text-center lg:text-left max-w-md">
              © 2024 PowerFloFunkHopInc. All rights reserved. Built on-chain.
            </p>
          </div>
          
          {/* Social links */}
          <div className="flex items-center gap-6">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-400 hover:text-purple-300 transition-colors duration-200"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="sr-only">{link.name}</span>
                  <Icon className="h-6 w-6" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};
