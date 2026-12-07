export interface Project {
  id: string;
  title: string;
  tagline: string;
  taglineId?: string;
  problem: string;
  problemId?: string;
  solution: string;
  solutionId?: string;
  stack: string[];
  impact: string;
  impactId?: string;
  liveUrl?: string;
  repoUrl?: string;
  screenshot: string;
  category?: 'web' | 'mobile' | 'system' | 'security';
  featured?: boolean;
}
