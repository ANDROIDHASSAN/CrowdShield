
import React from 'react';
import { BellIcon } from './icons/Icons';
import { UserButton } from '@clerk/clerk-react';

const Header: React.FC = () => {
  return (
    <header className="bg-brand-secondary h-20 flex items-center justify-between px-8 border-b border-brand-accent">
      <div>
        <h2 className="text-xl font-semibold text-white">Nashik Kumbh Mela 2027</h2>
        <div className="flex items-center text-sm text-brand-light">
          <span className="h-2 w-2 bg-green-500 rounded-full mr-2"></span>
          <span>System Status: Operational</span>
        </div>
      </div>
      <div className="flex items-center space-x-6">
        <button className="relative text-brand-light hover:text-white">
          <BellIcon className="h-6 w-6" />
          <span className="absolute -top-1 -right-1 h-4 w-4 bg-brand-red text-white text-xs rounded-full flex items-center justify-center">3</span>
        </button>
        <UserButton afterSignOutUrl="/" />
      </div>
    </header>
  );
};

export default Header;