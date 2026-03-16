/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Role = 'admin' | 'learner';

export interface KnowledgePoint {
  id: string;
  name: string;
  description: string;
  subjectId: string;
  isLit: boolean;
  progress: number; // 0-100
  relatedQuestions?: string[]; // Question IDs
  relatedPoints?: string[]; // KnowledgePoint IDs
  level: number; // 1, 2, 3...
  parentId?: string; // Parent node ID
  frequency?: '常考' | '必考' | '偶尔考';
  difficulty?: number; // 1-5
}

export interface Subject {
  id: string;
  name: string;
  structure: {
    id: string;
    name: string;
    points: string[]; // KnowledgePoint IDs
  }[];
}

export interface Question {
  id: string;
  type: 'written' | 'interview' | 'mock';
  content: string;
  options?: string[];
  answer: string;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  tags?: string[]; // e.g., '易错', '经典', '重复', '相似'
}

export interface DailyContent {
  id: string;
  title: string;
  source: string;
  content: string;
  date: string;
  status: 'draft' | 'reviewing' | 'published';
  matchedQuestions: string[]; // Question IDs
  isRead?: boolean;
  isCompleted?: boolean;
  category?: 'daily' | 'weekly' | 'monthly';
  type: 'knowledge' | 'current_affairs';
  summary?: string;
  coreElements?: string[];
  policyBackground?: string;
  expertInterpretation?: string;
  exampleQuestions?: string[]; // Question IDs for examples
  analogyQuestions?: string[]; // Question IDs for analogy
  mockQuestions?: string[]; // Question IDs for mock
  displayFormats?: {
    text: boolean;
    audio: boolean;
    video: boolean;
  };
  frequency?: '常考' | '必考' | '偶尔考';
  difficulty?: number; // 1-5
}

export interface LearningRecord {
  userId: string;
  date: string;
  duration: number; // minutes
  pointsGained: number;
  accuracy: number; // percentage
  wrongQuestions: string[]; // Question IDs
}
