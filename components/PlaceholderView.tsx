
import React from 'react';
import { UploadCloudIcon } from './icons/Icons';

const PlaceholderView: React.FC = () => (
  <div className="bg-brand-secondary p-8 rounded-xl shadow-2xl border border-brand-accent/50 max-w-3xl mx-auto text-center flex flex-col items-center h-full justify-center">
    <UploadCloudIcon className="h-16 w-16 mb-4 text-brand-light" />
    <h2 className="text-3xl font-bold text-white mb-2">No Analysis Data</h2>
    <p className="text-brand-light">Please upload a video first to view this page.</p>
  </div>
);

export default PlaceholderView;
