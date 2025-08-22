
export interface BoundingBox {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
  // For disaster simulation
  vx?: number; // velocity x
  vy?: number; // velocity y
  color?: string;
}

export enum DisasterType {
  None = 'None',
  Panic = 'Panic',
  Medical = 'Medical Emergency',
}

export interface FrameData {
  timestamp: number; // in seconds
  peopleCount: number;
  density: number; // percentage 0-100
  boundingBoxes: BoundingBox[];
  disasterType: DisasterType;
}

export enum AlertLevel {
  Info = 'Info',
  Warning = 'Warning',
  Critical = 'Critical',
}

export interface Alert {
  level: AlertLevel;
  message: string;
  suggestion: string;
}

export interface AnalysisResult {
  videoName: string;
  duration: number; // in seconds
  frameData: FrameData[];
  alerts: Alert[];
  summary: {
    peakDensity: number;
    avgDensity: number;
    maxPeople: number;
    avgPeople: number;
  };
}

export type WebsitePage = 'home' | 'features' | 'use-cases' | 'about';