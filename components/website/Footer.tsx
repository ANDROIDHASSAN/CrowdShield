import React from 'react';
import { ShieldCheckIcon, TwitterIcon, LinkedinIcon, GithubIcon } from '../icons/Icons';

const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 bg-brand-secondary/30 border-t border-brand-accent/20 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <ShieldCheckIcon className="h-8 w-8 text-brand-cyan" />
              <h1 className="text-2xl font-bold ml-2 text-white">CrowdShield</h1>
            </div>
            <p className="text-brand-light max-w-md">
              AI-Powered Safety for Large-Scale Events. Ensuring public safety through intelligent video analysis.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Product</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-brand-light hover:text-brand-cyan transition-colors">Features</a></li>
              <li><a href="#" className="text-brand-light hover:text-brand-cyan transition-colors">Use Cases</a></li>
              <li><a href="#" className="text-brand-light hover:text-brand-cyan transition-colors">Request a Demo</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-brand-light hover:text-brand-cyan transition-colors">About Us</a></li>
              <li><a href="#" className="text-brand-light hover:text-brand-cyan transition-colors">Contact</a></li>
              <li><a href="#" className="text-brand-light hover:text-brand-cyan transition-colors">Careers</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-brand-accent/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-brand-light text-sm">&copy; {new Date().getFullYear()} CrowdShield Inc. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="text-brand-light hover:text-brand-cyan transition-colors"><TwitterIcon className="h-5 w-5" /></a>
            <a href="#" className="text-brand-light hover:text-brand-cyan transition-colors"><LinkedinIcon className="h-5 w-5" /></a>
            <a href="#" className="text-brand-light hover:text-brand-cyan transition-colors"><GithubIcon className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
