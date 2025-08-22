
import React from 'react';
import type { AnalysisResult, FrameData } from '../types';
import AnalyticsChart from './AnalyticsChart';
import { RefreshCwIcon } from './icons/Icons';

interface AnalyticsViewProps {
  summary: AnalysisResult['summary'];
  frameData: FrameData[];
  onReset: () => void;
}

const AnalyticsView: React.FC<AnalyticsViewProps> = ({ summary, frameData, onReset }) => {
  return (
     <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Crowd Analytics</h2>
         <button
          onClick={onReset}
          className="flex items-center px-4 py-2 bg-brand-accent text-white font-semibold rounded-lg hover:bg-brand-light transition-colors duration-300"
        >
          <RefreshCwIcon className="h-5 w-5 mr-2" />
          Analyze Another Video
        </button>
      </div>
      <div className="bg-brand-secondary rounded-xl p-6 shadow-lg border border-brand-accent/50">
        <h3 className="text-xl font-semibold mb-4 text-white">Analysis Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div><p className="text-brand-light">Peak Density</p><p className="font-bold text-2xl text-brand-red">{summary.peakDensity}%</p></div>
            <div><p className="text-brand-light">Max People</p><p className="font-bold text-2xl">{summary.maxPeople}</p></div>
            <div><p className="text-brand-light">Avg Density</p><p className="font-bold text-2xl text-brand-yellow">{summary.avgDensity}%</p></div>
            <div><p className="text-brand-light">Avg People</p><p className="font-bold text-2xl">{summary.avgPeople}</p></div>
        </div>
      </div>
       <div className="bg-brand-secondary rounded-xl p-6 shadow-lg border border-brand-accent/50">
         <h3 className="text-xl font-semibold mb-4 text-white">Crowd Analytics Over Time</h3>
         <AnalyticsChart data={frameData} />
      </div>
    </div>
  );
};

export default AnalyticsView;
