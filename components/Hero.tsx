
import React from 'react';
import { SignInButton, SignUpButton } from '@clerk/clerk-react';
import { ShieldCheckIcon, CpuIcon, BarChart3Icon, SirenIcon } from './icons/Icons';

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="bg-brand-secondary/50 backdrop-blur-sm p-6 rounded-xl border border-brand-accent/30 transform hover:-translate-y-2 transition-transform duration-300">
    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-brand-cyan/10 mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-brand-light">{description}</p>
  </div>
);

const Hero: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-primary text-brand-text font-sans overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern opacity-10" style={{ zIndex: 0 }}></div>
       <header className="relative z-10 p-4 md:px-8 flex justify-between items-center">
        <div className="flex items-center">
          <ShieldCheckIcon className="h-8 w-8 text-brand-cyan" />
          <h1 className="text-2xl font-bold ml-2 text-white">CrowdShield</h1>
        </div>
        <div className="flex items-center space-x-2">
          <SignInButton mode="modal">
            <button className="px-4 py-2 text-sm font-semibold rounded-md hover:bg-brand-secondary transition-colors">
              Sign In
            </button>
          </SignInButton>
          <SignUpButton mode="modal">
            <button className="px-4 py-2 text-sm font-semibold bg-brand-cyan text-brand-primary rounded-md hover:bg-opacity-80 transition-colors">
              Get Started
            </button>
          </SignUpButton>
        </div>
      </header>

      <main className="relative z-10 container mx-auto px-4 py-20 md:py-32 text-center">
        <h2 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
          AI-Powered Safety for 
          <br />
          <span className="text-brand-cyan">Large-Scale Events</span>
        </h2>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-brand-light">
          CrowdShield analyzes video to detect dangerous crowd densities, identify potential disasters, and provide actionable insights to ensure public safety.
        </p>
        <div className="mt-10 flex justify-center space-x-4">
            <SignUpButton mode="modal">
                <button className="px-8 py-3 font-semibold bg-brand-cyan text-brand-primary rounded-lg hover:bg-opacity-80 transition-transform transform hover:scale-105 shadow-lg shadow-brand-cyan/20">
                    Request a Demo
                </button>
            </SignUpButton>
        </div>
      </main>
      
       <section className="relative z-10 container mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
                icon={<CpuIcon className="h-6 w-6 text-brand-cyan" />} 
                title="Comprehensive AI Analysis"
                description="Leverage AI to analyze crowd flow, density, and movement patterns to detect anomalies from any video source."
            />
            <FeatureCard 
                icon={<SirenIcon className="h-6 w-6 text-brand-cyan" />} 
                title="Disaster & Panic Detection"
                description="Our system identifies disaster signatures like crowd panic or stampedes, issuing critical alerts before situations escalate."
            />
            <FeatureCard 
                icon={<BarChart3Icon className="h-6 w-6 text-brand-cyan" />} 
                title="Intelligent Response"
                description="Receive clear heatmaps, density reports, and emergency response suggestions to proactively manage any situation."
            />
        </div>
      </section>
      
      <style>{`
          .bg-grid-pattern {
            background-image: linear-gradient(to right, rgba(65, 90, 119, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(65, 90, 119, 0.2) 1px, transparent 1px);
            background-size: 40px 40px;
          }
      `}</style>
    </div>
  );
};

export default Hero;