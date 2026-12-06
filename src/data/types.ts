export type Stance = "support" | "oppose" | "neutral";
export type Freshness = "fresh" | "review" | "stale";

export interface Source {
  id: string;
  title: string;
  author: string;
  url: string;
  date: string;
  votes: number;
  authority: number;
  stance: Stance;
  excerpt: string;
  freshness: Freshness;
  verification?: string;
  tag: string;
  channel: "知乎回答" | "知乎文章" | "公开资料";
}

export interface OptionScore {
  salary: number;
  growth: number;
  barrier: number;
  stability: number;
  transfer: number;
  timeCost: number;
}

export interface CareerOption {
  id: string;
  name: string;
  short: string;
  thesis: string;
  score: OptionScore;
  total: number;
  verdict: "chosen" | "rejected" | "reserve";
  reasons: string[];
  rebuttals: { claim: string; response: string; sourceIds: string[] }[];
}

export interface TimelineStep {
  window: string;
  title: string;
  detail: string;
  gate: string;
}

export interface DecisionCase {
  id: string;
  code: string;
  question: string;
  persona: string;
  constraints: string[];
  readTime: string;
  updatedAt: string;
  tags: string[];
  sources: Source[];
  options: CareerOption[];
  verdict: {
    title: string;
    oneLiner: string;
    confidence: number;
    rationale: { title: string; body: string; sourceIds: string[] }[];
    steelman: string;
    response: string;
    flipTriggers: string[];
  };
  timeline: TimelineStep[];
}

export interface Profile {
  name: string;
  city: string;
  target: string;
  years: string;
  school: string;
  major: string;
  phone: string;
  email: string;
  summary: string;
  skills: { name: string; level: number }[];
  experiences: {
    id: string;
    company: string;
    role: string;
    period: string;
    points: string[];
  }[];
}
