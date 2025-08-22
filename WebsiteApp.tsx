import React, { useState } from 'react';
import Navbar from './components/website/Navbar';
import Footer from './components/website/Footer';
import HomePage from './pages/HomePage';
import FeaturesPage from './pages/FeaturesPage';
import UseCasesPage from './pages/UseCasesPage';
import AboutPage from './pages/AboutPage';
import type { WebsitePage } from './types';

const WebsiteApp: React.FC = () => {
  const [page, setPage] = useState<WebsitePage>('home');

  const renderPage = () => {
    switch (page) {
      case 'features':
        return <FeaturesPage />;
      case 'use-cases':
        return <UseCasesPage />;
      case 'about':
        return <AboutPage />;
      case 'home':
      default:
        return <HomePage setPage={setPage} />;
    }
  };

  return (
    <div className="bg-brand-primary text-brand-text font-sans overflow-x-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern opacity-10" style={{ zIndex: 0 }}></div>
        <style>{`
          .bg-grid-pattern {
            background-image: linear-gradient(to right, rgba(65, 90, 119, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(65, 90, 119, 0.2) 1px, transparent 1px);
            background-size: 40px 40px;
          }
        `}</style>

        <Navbar currentPage={page} setPage={setPage} />
        <main className="relative z-10">
          {renderPage()}
        </main>
        <Footer />
    </div>
  );
};

export default WebsiteApp;
