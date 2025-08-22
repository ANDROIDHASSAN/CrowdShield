import React, { forwardRef, useState, SyntheticEvent } from 'react';
import type { BoundingBox } from '../types';
import { DisasterType } from '../types';

interface VideoPlayerProps {
  videoUrl: string;
  bboxes: BoundingBox[];
  disasterType: DisasterType;
}

const VideoPlayer = forwardRef<HTMLVideoElement, VideoPlayerProps>(({ videoUrl, bboxes, disasterType }, ref) => {
  const [aspectRatio, setAspectRatio] = useState('16 / 9'); // Default aspect ratio

  const handleMetadata = (e: SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    if (video.videoWidth && video.videoHeight && video.videoHeight > 0) {
      setAspectRatio(`${video.videoWidth} / ${video.videoHeight}`);
    }
  };
  
  const isDisaster = disasterType !== DisasterType.None;
  const borderColor = isDisaster ? 'border-brand-red animate-pulse' : 'border-transparent';

  return (
    <div
      className={`relative w-full bg-black rounded-lg overflow-hidden border-4 ${borderColor} transition-colors duration-300`}
      style={{ aspectRatio: aspectRatio }}
    >
      <video
        ref={ref}
        src={videoUrl}
        controls
        className="w-full h-full"
        autoPlay
        muted
        loop
        onLoadedMetadata={handleMetadata}
      />
      {isDisaster && (
         <div className="absolute top-2 left-2 bg-brand-red/80 text-white px-3 py-1 rounded-md text-sm font-bold z-10 uppercase">
           {disasterType} Detected
         </div>
      )}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        {bboxes.map(box => (
          <div
            key={box.id}
            className="absolute border-2 border-brand-cyan/70"
            style={{
              left: `${box.x}%`,
              top: `${box.y}%`,
              width: `${box.width}%`,
              height: `${box.height}%`,
            }}
          />
        ))}
      </div>
    </div>
  );
});

VideoPlayer.displayName = 'VideoPlayer';

export default VideoPlayer;