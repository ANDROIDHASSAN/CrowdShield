
import React from 'react';
import { ShieldCheckIcon, UploadIcon, LayoutDashboardIcon, BellIcon, LineChartIcon, SettingsIcon } from './icons/Icons';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active = false, disabled = false, onClick }) => (
  <a 
    href="#" 
    onClick={(e) => { e.preventDefault(); if (!disabled && onClick) onClick(); }}
    className={`flex items-center p-3 my-1 rounded-lg transition-colors duration-200 ${
      active 
        ? 'bg-brand-accent text-white shadow-lg' 
        : disabled
        ? 'text-brand-accent/50 cursor-not-allowed'
        : 'text-brand-light hover:bg-brand-secondary hover:text-white'
    }`}
    aria-disabled={disabled}
  >
    {icon}
    <span className="ml-4 font-medium">{label}</span>
  </a>
);

interface SidebarProps {
  activeView: string;
  onNavigate: (view: string) => void;
  analysisComplete: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, onNavigate, analysisComplete }) => {
  return (
    <div className="w-64 bg-brand-secondary h-screen p-4 flex-col justify-between hidden md:flex">
      <div>
        <div className="flex items-center mb-10 p-2">
          <ShieldCheckIcon className="h-10 w-10 text-brand-cyan" />
          <h1 className="text-2xl font-bold ml-3 text-white">CrowdShield</h1>
        </div>
        <nav>
          <NavItem icon={<UploadIcon className="h-6 w-6" />} label="Upload" active={activeView === 'upload'} onClick={() => onNavigate('upload')} />
          <NavItem icon={<LayoutDashboardIcon className="h-6 w-6" />} label="Dashboard" active={activeView === 'dashboard'} disabled={!analysisComplete} onClick={() => onNavigate('dashboard')} />
          <NavItem icon={<BellIcon className="h-6 w-6" />} label="Alerts" active={activeView === 'alerts'} disabled={!analysisComplete} onClick={() => onNavigate('alerts')} />
          <NavItem icon={<LineChartIcon className="h-6 w-6" />} label="Analytics" active={activeView === 'analytics'} disabled={!analysisComplete} onClick={() => onNavigate('analytics')} />
        </nav>
      </div>
      <div>
        <NavItem icon={<SettingsIcon className="h-6 w-6" />} label="Settings" active={activeView === 'settings'} onClick={() => onNavigate('settings')} />
      </div>
    </div>
  );
};

export default Sidebar;
