
export type EssayLengthType = 'BOOK' | 'NEWS' | 'ONLINE' | 'MEDITATION' | 'CUSTOM';
export type ModelingStageType = 
  | 'STAGE_CLASSIC' 
  | 'STAGE_POETIC' 
  | 'STAGE_CONTEMPORARY' 
  | 'STAGE_PROPHETIC' 
  | 'STAGE_MYSTICAL' 
  | 'STAGE_NARRATIVE' 
  | 'STAGE_CRITICAL' 
  | 'STAGE_LITURGICAL';

export interface ModelingStageInfo {
  id: ModelingStageType;
  title: string;
  subtitle: string;
  description: string;
  question: string;
  color: string;
  masters: string[];
}

export interface PrecisionPolish {
  target: string;
  refined: string;
  nuance: string;
  modelEssayist: string;
  modelLogic: string;
}

export interface StructuralStepAnalysis {
  stage: '起' | '承' | '轉' | '結';
  logic: string;
  diagnosis: string; 
  feedback: string;
  effect: string;
  originalFragment: string; 
  structuredFragment: string; 
}

export interface EssayClinic {
  summary: string;
  originalScore: number; 
  structuralAnalysis: StructuralStepAnalysis[];
  precisionPolishing: PrecisionPolish[];
  philosophicalInsight: string;
}

export interface EssayGenerationResult {
  structuredEssay: string; 
  finalPolishedEssay: string; 
  clinic: EssayClinic;
}

export enum GenerationStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
