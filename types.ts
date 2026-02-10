
export enum AppPhase {
  LOBBY = 'LOBBY',
  FORETHOUGHT = 'FORETHOUGHT',
  PERFORMANCE = 'PERFORMANCE',
  REFLECTION = 'REFLECTION',
  DASHBOARD = 'DASHBOARD'
}

export interface LearningSession {
  subject: string;
  predictedScore: number;
  strategy: string;
  actualScore: number | null;
  questions: string[];
  reflections: {
    see: string;
    think: string;
    wonder: string;
  };
  timestamp: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
}

export interface GardenPlant {
  id: string;
  name: string;
  health: number; // 0-100
  lastWatered: number;
}
