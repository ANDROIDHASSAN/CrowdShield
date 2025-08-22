import React from 'react';
import { SignInButton, SignUpButton } from '@clerk/clerk-react';
import { ShieldCheckIcon } from '../icons/Icons';
import { motion } from 'framer-motion';
import type { WebsitePage } from '../../types';

interface NavLinkProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

const NavLink: React.FC<NavLinkProps> = ({ label, active, onClick }) => (
  <button onClick={onClick} className="relative px-3 py-2 text-sm font-medium text-brand-light hover:text-white transition-colors duration-300">
    {label}
    {active && (
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-cyan"
        layoutId="underline"
        initial={false}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    )}
  </button>
);

interface NavbarProps {
    currentPage: WebsitePage;
    setPage: (page: WebsitePage) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setPage }) => {
    const navItems: { label: string, page: WebsitePage }[] = [
        { label: 'Home', page: 'home' },
        { label: 'Features', page: 'features' },
        { label: 'Use Cases', page: 'use-cases' },
        { label: 'About', page: 'about' },
    ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
        <div className="container mx-auto px-4">
             <div className="mt-4 flex justify-between items-center bg-brand-secondary/50 backdrop-blur-lg border border-brand-accent/30 rounded-xl p-2 md:p-3">
                <a href="#" onClick={() => setPage('home')} className="flex items-center space-x-2">
                    <ShieldCheckIcon className="h-8 w-8 text-brand-cyan" />
                    <h1 className="text-xl font-bold text-white hidden md:block">CrowdShield</h1>
                </a>
                <nav className="hidden md:flex items-center space-x-2">
                    {navItems.map(item => (
                        <NavLink 
                            key={item.page}
                            label={item.label}
                            active={currentPage === item.page}
                            onClick={() => setPage(item.page)}
                        />
                    ))}
                </nav>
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
            </div>
        </div>
    </header>
  );
};

export default Navbar;
