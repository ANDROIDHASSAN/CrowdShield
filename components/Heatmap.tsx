
import React from 'react';

interface HeatmapProps {
  density: number; // 0-100
}

const Heatmap: React.FC<HeatmapProps> = ({ density }) => {
  const gridSize = 10;
  
  const getColor = (cellValue: number, density: number) => {
    const threshold = density / 100;
    if (cellValue > threshold) {
      return 'bg-brand-secondary';
    }
    if (threshold > 0.85) {
      return 'bg-brand-red/90';
    } else if (threshold > 0.6) {
      return 'bg-brand-yellow/80';
    } else {
      return 'bg-green-500/70';
    }
  };

  return (
    <div className="grid grid-cols-10 gap-1 aspect-square">
      {Array.from({ length: gridSize * gridSize }).map((_, index) => {
        const cellValue = Math.random();
        return (
          <div
            key={index}
            className={`w-full h-full rounded-sm transition-colors duration-300 ${getColor(cellValue, density)}`}
          />
        );
      })}
    </div>
  );
};

export default Heatmap;
