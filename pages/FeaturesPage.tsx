import React from 'react';
import { motion } from 'framer-motion';
import { UsersIcon, MapIcon, ZapIcon, SirenIcon } from '../components/icons/Icons';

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

const FeatureDetail = ({ icon, title, description, reverse = false }: { icon: React.ReactNode, title: string, description: string, reverse?: boolean }) => (
    <motion.div 
        initial={{ opacity: 0, x: reverse ? 50 : -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className={`flex flex-col md:flex-row items-center gap-12 ${reverse ? 'md:flex-row-reverse' : ''}`}
    >
        <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-brand-cyan/10 mb-4 text-brand-cyan">
                {icon}
            </div>
            <h3 className="text-3xl font-bold text-white mb-4">{title}</h3>
            <p className="text-brand-light text-lg">{description}</p>
        </div>
        <div className="flex-1 w-full bg-brand-secondary rounded-xl p-8 border border-brand-accent/30 min-h-[200px]">
            {/* Placeholder for visual content */}
             <div className="w-full h-full bg-brand-primary rounded-lg flex items-center justify-center text-brand-light">Visual representation</div>
        </div>
    </motion.div>
);


const FeaturesPage: React.FC = () => {
  return (
    <motion.div 
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="container mx-auto px-4 pt-40 pb-20"
    >
      <motion.div variants={itemVariants} className="text-center mb-20">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white">Platform Capabilities</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-brand-light">
          Discover the advanced AI-driven tools that make CrowdShield the ultimate solution for event safety.
        </p>
      </motion.div>

      <div className="space-y-24">
          <FeatureDetail
            icon={<UsersIcon className="h-6 w-6"/>}
            title="Real-Time People Counting"
            description="Our AI accurately counts individuals in dense crowds from any video feed, giving you precise data on attendance and occupancy levels at all times."
          />
          <FeatureDetail
            icon={<MapIcon className="h-6 w-6"/>}
            title="Crowd Density Heatmaps"
            description="Visualize crowd concentration with intuitive, color-coded heatmaps. Instantly identify high-density zones and potential bottlenecks before they become a problem."
            reverse={true}
          />
          <FeatureDetail
            icon={<ZapIcon className="h-6 w-6"/>}
            title="Predictive Congestion Alerts"
            description="CrowdShield's predictive analytics engine forecasts potential congestion points based on crowd flow and density trends, allowing for proactive intervention."
          />
           <FeatureDetail
            icon={<SirenIcon className="h-6 w-6"/>}
            title="Disaster Signature Detection"
            description="The system is trained to recognize movement patterns indicative of panic or stampedes. It issues immediate, critical alerts to authorities, enabling rapid response."
            reverse={true}
          />
      </div>
    </motion.div>
  );
};

export default FeaturesPage;