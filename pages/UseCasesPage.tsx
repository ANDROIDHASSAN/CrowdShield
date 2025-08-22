import React from 'react';
import { motion } from 'framer-motion';
import { MusicIcon, StadiumIcon, TempleIcon, BuildingIcon } from '../components/icons/Icons';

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

const UseCaseCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <motion.div variants={itemVariants} className="bg-brand-secondary/50 backdrop-blur-sm p-8 rounded-xl border border-brand-accent/30 text-center flex flex-col items-center">
    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-brand-cyan/10 mb-6 text-brand-cyan">
      {icon}
    </div>
    <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
    <p className="text-brand-light flex-grow">{description}</p>
  </motion.div>
);

const UseCasesPage: React.FC = () => {
  return (
    <motion.div 
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="container mx-auto px-4 pt-40 pb-20"
    >
      <motion.div variants={itemVariants} className="text-center mb-20">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white">Versatile Applications</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-brand-light">
          CrowdShield is designed for any environment where large groups of people gather.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <UseCaseCard 
            icon={<MusicIcon />}
            title="Music Festivals"
            description="Monitor multiple stages and entry points to manage crowd flow, prevent crushing at barricades, and ensure a safe experience for all attendees."
          />
          <UseCaseCard 
            icon={<TempleIcon />}
            title="Religious Gatherings"
            description="Safely manage massive pilgrimages and gatherings like the Kumbh Mela by predicting crowd surges and identifying potential stampede risks."
          />
          <UseCaseCard 
            icon={<StadiumIcon />}
            title="Sporting Events"
            description="Optimize entry and exit flows at stadiums, monitor seating sections for unusual activity, and enhance overall spectator safety during high-stakes games."
          />
          <UseCaseCard 
            icon={<BuildingIcon />}
            title="Public & Urban Spaces"
            description="Apply crowd analysis to public squares, transportation hubs, and city centers to improve urban planning and emergency preparedness."
          />
      </div>
    </motion.div>
  );
};

export default UseCasesPage;