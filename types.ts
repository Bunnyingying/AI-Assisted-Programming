export enum UserRole {
  STUDENT = 'STUDENT',
  TEACHER = 'TEACHER'
}

export enum CodeMode {
  BLOCKS = 'BLOCKS',
  TEXT = 'TEXT'
}

export enum TaskDifficulty {
  NOVICE = '初级',
  INTERMEDIATE = '中级',
  ADVANCED = '高级'
}

export enum TaskType {
  CODE = 'CODE',         // 编程任务
  KNOWLEDGE = 'KNOWLEDGE' // 知识点/问答任务
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface Task {
  id: string;
  type: TaskType;       // New field to distinguish task types
  title: string;
  description: string;
  difficulty: TaskDifficulty;
  concept: string; 
  
  // Fields for Code Tasks
  preSetDefectType?: string; 
  solution?: string;    // Reference solution code

  // Fields for Knowledge Tasks
  content?: string;     // Markdown-like text for knowledge teaching
  quiz?: QuizQuestion;  // Quiz for checking understanding
}

export interface ReflectionEntry {
  aiPurpose: string;
  learnedConcept: string;
  manualFixes: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface ClassMetric {
  concept: string;
  errorRate: number; // 0-100
  stuckCount: number;
}