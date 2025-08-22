
import React from 'react';
import type { Alert } from '../types';
import AlertCard from './AlertCard';
import { RefreshCwIcon } from './icons/Icons';

interface AlertsViewProps {
  alerts: Alert[];
  onReset: () => void;
}

const AlertsView: React.FC<AlertsViewProps> = ({ alerts, onReset }) => {
  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Alerts & Recommendations</h2>
        <button
          onClick={onReset}
          className="flex items-center px-4 py-2 bg-brand-accent text-white font-semibold rounded-lg hover:bg-brand-light transition-colors duration-300"
        >
          <RefreshCwIcon className="h-5 w-5 mr-2" />
          Analyze Another Video
        </button>
      </div>
      <div className="bg-brand-secondary rounded-xl p-6 shadow-lg border border-brand-accent/50">
        <div className="space-y-4">
          {alerts.length > 0 ? (
            alerts.map((alert, index) => <AlertCard key={index} alert={alert} />)
          ) : (
            <p className="text-brand-light text-center py-8">No alerts were generated for this video.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AlertsView;
