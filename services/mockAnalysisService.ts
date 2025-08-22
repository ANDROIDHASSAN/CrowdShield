
import type { FrameData, BoundingBox, AnalysisResult } from '../types';
import { DisasterType } from '../types';

const VIDEO_DURATION = 60; 
const FRAME_INTERVAL = 1; 
const BASE_PEOPLE_COUNT = 200;
const PANIC_START_TIME = 30;
const PANIC_END_TIME = 45;
const MEDICAL_EMERGENCY_START_TIME = 48;

const generateBoundingBoxes = (
  count: number,
  timestamp: number
): BoundingBox[] => {
  const boxes: BoundingBox[] = [];
  const panicCenterX = 70;
  const panicCenterY = 50;

  for (let i = 0; i < count; i++) {
    const box: BoundingBox = {
      id: i,
      x: Math.random() * 95,
      y: 20 + Math.random() * 75,
      width: 1 + Math.random() * 2,
      height: 3 + Math.random() * 5,
      vx: (Math.random() - 0.5) * 0.2, 
      vy: (Math.random() - 0.5) * 0.2,
    };

 
    if (timestamp >= PANIC_START_TIME && timestamp < PANIC_END_TIME) {
     
      const dx = box.x - panicCenterX;
      const dy = box.y - panicCenterY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > 0) {
        box.vx = (dx / dist) * 5 * Math.random(); 
        box.vy = (dy / dist) * 5 * Math.random();
      }
    } else if (timestamp >= MEDICAL_EMERGENCY_START_TIME) {
      
      if (i < count / 5) { 
         box.x = 45 + (Math.random() - 0.5) * 20;
         box.y = 45 + (Math.random() - 0.5) * 20;
         box.vx = 0;
         box.vy = 0;
      }
    }
    
 
    box.x += box.vx || 0;
    box.y += box.vy || 0;

    
    box.x = Math.max(0, Math.min(98, box.x));
    box.y = Math.max(0, Math.min(95, box.y));

    boxes.push(box);
  }
  return boxes;
};

export const generateMockAnalysis = (): Omit<AnalysisResult, 'alerts'> => {
  const frameData: FrameData[] = [];
  let peakDensity = 0;
  let maxPeople = 0;
  let totalDensity = 0;
  let totalPeople = 0;
  let lastBoxes: BoundingBox[] = [];

  for (let t = 0; t <= VIDEO_DURATION; t += FRAME_INTERVAL) {
    
    const peopleCount = Math.floor(BASE_PEOPLE_COUNT + Math.sin(t / 15) * 300 + Math.random() * 100);
    const density = Math.min(98, Math.floor((peopleCount / 3500) * 100 + Math.random() * 5));
    
    let disasterType = DisasterType.None;
    if (t >= PANIC_START_TIME && t < PANIC_END_TIME) {
        disasterType = DisasterType.Panic;
    } else if (t >= MEDICAL_EMERGENCY_START_TIME) {
        disasterType = DisasterType.Medical;
    }

    const boundingBoxes = generateBoundingBoxes(Math.floor(peopleCount / 30), t);

    frameData.push({
      timestamp: t,
      peopleCount: peopleCount,
      density: density,
      boundingBoxes: boundingBoxes,
      disasterType: disasterType,
    });
    
    lastBoxes = boundingBoxes;

    if (density > peakDensity) peakDensity = density;
    if (peopleCount > maxPeople) maxPeople = peopleCount;
    totalDensity += density;
    totalPeople += peopleCount;
  }

  const frameCount = frameData.length;
  const avgDensity = Math.round(totalDensity / frameCount);
  const avgPeople = Math.round(totalPeople / frameCount);
  
  return {
    videoName: 'Full view Kumbathon',
    duration: VIDEO_DURATION,
    frameData,
    summary: {
      peakDensity,
      avgDensity,
      maxPeople,
      avgPeople
    }
  };
};