import React, { useState, useRef, useEffect } from 'react';
import type { AnalysisResult, FrameData } from '../types';
import { DisasterType } from '../types';
import VideoPlayer from './VideoPlayer';
import AlertCard from './AlertCard';
import Heatmap from './Heatmap';
import AnalyticsChart from './AnalyticsChart';
import { RefreshCwIcon } from './icons/Icons';

interface AnalysisDashboardProps {
  result: AnalysisResult;
  videoUrl: string;
  onReset: () => void;
}

const AnalysisDashboard: React.FC<AnalysisDashboardProps> = ({ result, videoUrl, onReset }) => {
  const [currentTime, setCurrentTime] = useState(0);
  const [currentFrame, setCurrentFrame] = useState<FrameData | null>(result.frameData[0] || null);
  const [isPortrait, setIsPortrait] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const handleTimeUpdate = () => {
      const time = videoElement.currentTime;
      setCurrentTime(time);
      const closestFrame = result.frameData.reduce((prev, curr) => {
        return (Math.abs(curr.timestamp - time) < Math.abs(prev.timestamp - time) ? curr : prev);
      });
      setCurrentFrame(closestFrame);
    };

    const handleMetadata = () => {
      if (videoElement.videoWidth && videoElement.videoHeight) {
        setIsPortrait(videoElement.videoHeight > videoElement.videoWidth);
      }
    };

    videoElement.addEventListener('loadedmetadata', handleMetadata);
    videoElement.addEventListener('timeupdate', handleTimeUpdate);
    
    // Clean up listeners
    return () => {
      videoElement.removeEventListener('loadedmetadata', handleMetadata);
      videoElement.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, [result.frameData, videoUrl]);

  const densityColor = currentFrame 
    ? currentFrame.density > 85 ? 'text-brand-red' : currentFrame.density > 60 ? 'text-brand-yellow' : 'text-brand-cyan'
    : 'text-brand-cyan';
  
  const threatColor = currentFrame?.disasterType !== DisasterType.None ? 'text-brand-red' : densityColor;
  const threatText = currentFrame?.disasterType !== DisasterType.None ? currentFrame?.disasterType : 'Normal';


  // Adjust column spans based on video orientation for a balanced layout
  const videoSectionClasses = isPortrait ? 'lg:col-span-1' : 'lg:col-span-2';
  const statsSectionClasses = isPortrait ? 'lg:col-span-2' : 'lg:col-span-1';

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Analysis for: <span className="text-brand-cyan">{result.videoName}</span></h2>
        <button
          onClick={onReset}
          className="flex items-center px-4 py-2 bg-brand-accent text-white font-semibold rounded-lg hover:bg-brand-light transition-colors duration-300"
        >
          <RefreshCwIcon className="h-5 w-5 mr-2" />
          Analyze Another Video
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className={`${videoSectionClasses} space-y-6`}>
          <div className="bg-brand-secondary rounded-xl p-4 shadow-lg border border-brand-accent/50">
            <VideoPlayer ref={videoRef} videoUrl={videoUrl} bboxes={currentFrame?.boundingBoxes || []} disasterType={currentFrame?.disasterType || DisasterType.None} />
          </div>
          <div className="bg-brand-secondary rounded-xl p-6 shadow-lg border border-brand-accent/50">
            <h3 className="text-xl font-semibold mb-4 text-white">Alerts & Recommendations</h3>
            <div className="space-y-4">
              {result.alerts.map((alert, index) => (
                <AlertCard key={index} alert={alert} />
              ))}
            </div>
          </div>
        </div>
        
        <div className={`${statsSectionClasses} space-y-6`}>
          <div className="bg-brand-secondary rounded-xl p-6 shadow-lg border border-brand-accent/50">
            <h3 className="text-xl font-semibold mb-4 text-white">Live Stats</h3>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-sm text-brand-light">People Count</p>
                <p className="text-3xl font-bold text-white">{currentFrame?.peopleCount || 0}</p>
              </div>
              <div>
                <p className="text-sm text-brand-light">Density</p>
                <p className={`text-3xl font-bold ${densityColor}`}>{currentFrame?.density || 0}%</p>
              </div>
            </div>
             <div className="mt-6 text-center">
                <p className="text-sm text-brand-light">Threat Level</p>
                <p className={`text-2xl font-bold ${threatColor}`}>{threatText}</p>
            </div>
            <div className="mt-4">
              <p className="text-sm text-brand-light text-center">Video Time</p>
              <p className="text-lg font-mono text-center text-white">{currentTime.toFixed(2)}s / {result.duration}s</p>
            </div>
          </div>
          <div className="bg-brand-secondary rounded-xl p-6 shadow-lg border border-brand-accent/50">
            <h3 className="text-xl font-semibold mb-4 text-white">Density Heatmap</h3>
            <Heatmap density={currentFrame?.density || 0} />
          </div>
          <div className="bg-brand-secondary rounded-xl p-6 shadow-lg border border-brand-accent/50">
            <h3 className="text-xl font-semibold mb-4 text-white">Summary</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
                <div><p className="text-brand-light">Peak Density</p><p className="font-bold text-lg text-brand-red">{result.summary.peakDensity}%</p></div>
                <div><p className="text-brand-light">Max People</p><p className="font-bold text-lg">{result.summary.maxPeople}</p></div>
                <div><p className="text-brand-light">Avg Density</p><p className="font-bold text-lg text-brand-yellow">{result.summary.avgDensity}%</p></div>
                <div><p className="text-brand-light">Avg People</p><p className="font-bold text-lg">{result.summary.avgPeople}</p></div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-brand-secondary rounded-xl p-6 shadow-lg border border-brand-accent/50">
         <h3 className="text-xl font-semibold mb-4 text-white">Crowd Analytics Over Time</h3>
         <AnalyticsChart data={result.frameData} />
      </div>

    </div>
  );
};

export default AnalysisDashboard;