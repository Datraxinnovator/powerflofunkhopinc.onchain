'use client';

import React from 'react';
import { Shield, DollarSign, Users } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'IP Protection',
    description: 'Smart contracts ensure your intellectual property is secured and verifiable on the blockchain.',
    gradient: 'from-green-400 to-emerald-500',
  },
  {
    icon: DollarSign,
    title: 'Instant Monetization',
    description: 'Automated royalty distributions from Web2 to Web3. Get paid fairly and promptly.',
    gradient: 'from-purple-400 to-pink-500',
  },
  {
    icon: Users,
    title: 'Community Owned',
    description: 'A decentralized platform where creators and fans connect directly without intermediaries.',
    gradient: 'from-blue-400 to-cyan-500',
  },
];

export const FeaturesSection: React.FC = () => {
  return (
    <section className="section-padding">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="card-glass group hover:scale-105 transition-all duration-300"
                style={{
                  animationDelay: `${index * 200}ms`,
                }}
              >
                <div className="flex flex-col items-center text-center">
                  {/* Icon with gradient background */}
                  <div className={`mb-6 rounded-full bg-gradient-to-r ${feature.gradient} p-4`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="mb-4 text-2xl font-bold text-white group-hover:text-gradient transition-all duration-300">
                    {feature.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-300 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
