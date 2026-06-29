export interface SkillPill {
  id: string;
  label: string;
  active: boolean;
}

export interface BarData {
  name: string;
  value: number;
}

export interface ChartData {
  type: string;
  title?: string;
  xAxis?: string;
  yAxis?: string;
  bars: BarData[];
}

export interface PersonData {
  name: string;
  role: string;
  value: number;
  status: 'r' | 'g' | 'a';
}

export interface KpiData {
  title: string;
  value: string | number;
  unit?: string;
}

export interface Message {
  id: string;
  sender: 'user' | 'system';
  text: string;
  tag?: string;
  tagn?: string;
  clar?: string;
  intro?: string;
  bars?: BarData[];
  charts?: ChartData[];
  ppl?: PersonData[];
  kpis?: KpiData[];
  foot?: string[];
  timestamp?: Date;
  conversationId?: string;
  filters?: any,
  assumptions?: string
  evidence?: string
}

export interface MetricData {
  label: string;
  value: string;
  subValue?: string;
  badge?: string;
  trend?: string;
}

export interface FilterState {
  line: string;
  role: string;
  skillFocus: string;
  period: string;
}
