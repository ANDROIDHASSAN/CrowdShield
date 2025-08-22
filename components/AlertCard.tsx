
import React from 'react';
import type { Alert } from '../types';
import { AlertLevel } from '../types';
import { AlertTriangleIcon, InfoIcon, ShieldAlertIcon } from './icons/Icons';

interface AlertCardProps {
  alert: Alert;
}

const alertStyles = {
  [AlertLevel.Critical]: {
    bgColor: 'bg-brand-red/10',
    borderColor: 'border-brand-red',
    iconColor: 'text-brand-red',
    icon: <ShieldAlertIcon className="h-6 w-6" />,
  },
  [AlertLevel.Warning]: {
    bgColor: 'bg-brand-yellow/10',
    borderColor: 'border-brand-yellow',
    iconColor: 'text-brand-yellow',
    icon: <AlertTriangleIcon className="h-6 w-6" />,
  },
  [AlertLevel.Info]: {
    bgColor: 'bg-brand-cyan/10',
    borderColor: 'border-brand-cyan',
    iconColor: 'text-brand-cyan',
    icon: <InfoIcon className="h-6 w-6" />,
  },
};

const AlertCard: React.FC<AlertCardProps> = ({ alert }) => {
  const styles = alertStyles[alert.level];

  return (
    <div className={`p-4 rounded-lg border-l-4 flex items-start space-x-4 ${styles.bgColor} ${styles.borderColor}`}>
      <div className={`${styles.iconColor} flex-shrink-0 mt-1`}>
        {styles.icon}
      </div>
      <div>
        <h4 className="font-bold text-white">{alert.message}</h4>
        <p className="text-sm text-brand-light mt-1">{alert.suggestion}</p>
      </div>
    </div>
  );
};

export default AlertCard;
