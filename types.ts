
export enum ViewType {
  HOME = 'HOME',
  ARCHIVE = 'ARCHIVE',
  ANALYSIS = 'ANALYSIS',
  PROFILE = 'PROFILE',
  PROBLEM_SOLVING = 'PROBLEM_SOLVING',
  RESULTS = 'RESULTS',
  PK_ARENA = 'PK_ARENA',
  ERROR_BOOK = 'ERROR_BOOK',
  KNOWLEDGE_DETAIL = 'KNOWLEDGE_DETAIL'
}

export interface Problem {
  id: string;
  topic: string;
  difficulty: '简单' | '中等' | '困难' | '压轴';
  statement: string;
  formula?: string;
  answer: string;
  mastery?: number;
}

export interface UserStats {
  todayTime: string;
  knowledgePoints: number;
  streak: number;
  level: number;
  exp: number;
  totalSolved: number;
  rank: string;
}
