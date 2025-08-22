import React from 'react';
import { SignUpButton } from '@clerk/clerk-react';
import { motion } from 'framer-motion';
import { CpuIcon, SirenIcon, BarChart3Icon } from '../components/icons/Icons';
import type { WebsitePage } from '../types';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
    },
  },
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <motion.div variants={itemVariants} className="bg-brand-secondary/50 backdrop-blur-sm p-6 rounded-xl border border-brand-accent/30 transform hover:-translate-y-2 transition-transform duration-300">
    <div className="flex items-center justify-center h-12 w-12 rounded-full bg-brand-cyan/10 mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-brand-light">{description}</p>
  </motion.div>
);

interface HomePageProps {
  setPage: (page: WebsitePage) => void;
}

const HomePage: React.FC<HomePageProps> = ({ setPage }) => {
  return (
    <>
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="container mx-auto px-4 pt-40 pb-20 md:pt-48 md:pb-32 text-center"
      >
        <motion.h1 variants={itemVariants} className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
          AI-Powered Safety for 
          <br />
          <span className="text-brand-cyan">Large-Scale Events</span>
        </motion.h1>
        <motion.p variants={itemVariants} className="mt-6 max-w-2xl mx-auto text-lg text-brand-light">
          CrowdShield analyzes video to detect dangerous crowd densities, identify potential disasters, and provide actionable insights to ensure public safety.
        </motion.p>
        <motion.div variants={itemVariants} className="mt-10 flex justify-center space-x-4">
          <SignUpButton mode="modal">
            <button className="px-8 py-3 font-semibold bg-brand-cyan text-brand-primary rounded-lg hover:bg-opacity-80 transition-transform transform hover:scale-105 shadow-lg shadow-brand-cyan/20">
              Request a Demo
            </button>
          </SignUpButton>
          <button 
            onClick={() => setPage('features')}
            className="px-8 py-3 font-semibold bg-brand-secondary text-white rounded-lg hover:bg-brand-accent transition-colors"
          >
            Learn More
          </button>
        </motion.div>
      </motion.div>
      
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
        className="container mx-auto px-4 pb-20"
      >
        <motion.div variants={itemVariants} className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white">Trusted by Event Organizers Worldwide</h2>
            <p className="text-brand-light mt-2">Powering safety at the world's largest gatherings.</p>
        </motion.div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            {['Kumbh Mela Authority', 'Global Event Safety', 'Olympics Committee', 'LiveNation Events'].map((name, i) => (
                 <motion.div key={name} custom={i} variants={itemVariants} className="text-center text-brand-light font-semibold text-lg opacity-60">
                     {name}
                 </motion.div>
            ))}
        </div>
      </motion.section>

      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
        className="container mx-auto px-4 py-20"
      >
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
      </motion.section>
    </>
  );
};

export default HomePage;
