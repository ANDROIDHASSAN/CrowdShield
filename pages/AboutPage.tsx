import React from 'react';
import { motion } from 'framer-motion';
import { GlobeIcon, GitBranchIcon, CodeIcon, ShieldCheckIcon } from '../components/icons/Icons';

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

const PrincipleCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
    <motion.div variants={itemVariants}>
        <div className="flex items-center text-brand-cyan mb-3">
            {icon}
            <h3 className="ml-3 font-bold text-xl text-white">{title}</h3>
        </div>
        <p className="text-brand-light">{description}</p>
    </motion.div>
);

const AboutPage: React.FC = () => {
  return (
    <motion.div 
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="container mx-auto px-4 pt-40 pb-20"
    >
      <motion.div variants={itemVariants} className="text-center mb-20">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white">Our Mission</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-brand-light">
          We believe technology holds the key to making large-scale public gatherings safer for everyone. Our mission is to empower event organizers and public safety officials with state-of-the-art AI tools to proactively protect lives and prevent disasters.
        </p>
      </motion.div>

       <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
        className="bg-brand-secondary/50 p-10 rounded-2xl border border-brand-accent/30"
      >
        <h2 className="text-3xl font-bold text-white mb-10 text-center">The Technology Behind CrowdShield</h2>
        <div className="grid md:grid-cols-3 gap-10">
            <PrincipleCard
                icon={<GlobeIcon className="h-6 w-6" />}
                title="Powered by Gemini"
                description="We leverage Google's cutting-edge Gemini models for unparalleled accuracy in video analysis, pattern recognition, and predictive insights."
            />
            <PrincipleCard
                icon={<GitBranchIcon className="h-6 w-6" />}
                title="Ethical AI by Design"
                description="Our system is built with a focus on privacy and ethical considerations, ensuring that safety is enhanced without compromising individual rights."
            />
            <PrincipleCard
                icon={<ShieldCheckIcon className="h-6 w-6" />}
                title="Actionable & Reliable"
                description="We translate complex data into clear, actionable alerts and suggestions, providing a reliable tool for decision-makers in critical situations."
            />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AboutPage;
