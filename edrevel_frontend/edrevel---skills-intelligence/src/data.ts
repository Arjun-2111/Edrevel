import { SkillPill, Message, FilterState } from './types';

export const INITIAL_SKILLS: SkillPill[] = [
  { id: 'si', label: 'Skills Intelligence', active: true },
  { id: 'co', label: 'Compliance', active: true },
  { id: 're', label: 'Readiness', active: true },
  { id: 'a', label: 'People', active: true },
  { id: 'g', label: 'Programs', active: false },
];

export const SUGGESTED_PROMPTS = [
  {
    icon: '💡',
    title: "Where are our biggest skill gaps right now?",
    category: 'si',
    color: '#0E7BA0',
  },
  {
    icon: '🛡️',
    title: "Who on Line 4 isn't compliant on Machine Safety?",
    category: 'co',
    color: '#7B61C4',
  },
  {
    icon: '📈',
    title: "Who's ready to advance to Maintenance Technician?",
    category: 're',
    color: '#2FA169',
  }
];

export const MOCK_SCENARIOS = {
  gaps: {
    tag: 'si',
    tagn: 'Skills Intelligence',
    clar: "Ranked plant-wide by workers below role threshold. Assuming all 4 lines —",
    intro: "Three skills are dragging readiness. Preventive Maintenance is the clear #1 — 142 workers below threshold, concentrated on Lines 1 and 4.",
    bars: [
      { name: 'Preventive Maintenance', value: 42 },
      { name: 'Incident Response', value: 55 },
      { name: 'Troubleshooting', value: 58 },
      { name: 'Compliance Procedures', value: 64 }
    ],
    foot: ["Assign program to gap", "Break down by line"]
  },
  compliance: {
    tag: 'co',
    tagn: 'Compliance',
    clar: "Filtered to Line 4 · Machine Safety, threshold 75 (OSHA 1910).",
    intro: "2 of 9 Line 4 operators are below the Machine Safety compliance line. Both have a recertification session auto-assigned.",
    ppl: [
      { name: 'Andre Boateng', role: 'Production Operator', value: 42, status: 'r' as const },
      { name: 'James Whitfield', role: 'Production Operator', value: 60, status: 'a' as const }
    ],
    foot: ["Auto-assign certification", "Export non-compliance list"]
  },
  readiness: {
    tag: 're',
    tagn: 'Readiness',
    clar: "Showing workers within 1 skill of the Maintenance Technician role profile.",
    intro: "Marcus Reed is your strongest candidate — he meets 6 of 7 role skills. Only Preventive Maintenance (70) sits under the 80 threshold.",
    ppl: [
      { name: 'Marcus Reed', role: 'Production Operator · Line 3', value: 91, status: 'g' as const },
      { name: 'Lena Vásquez', role: 'Maintenance Tech · Line 1', value: 79, status: 'g' as const },
      { name: 'Caleb Ruiz', role: 'Production Operator · Line 1', value: 58, status: 'a' as const }
    ],
    foot: ["Build advancement path", "Notify supervisors"]
  }
};



export const INITIAL_METRICS = [
  { label: 'Readiness Index', value: '78%', badge: '▲6', trend: 'up' },
  { label: 'Job-ready now', value: '312', subValue: '/480', trend: 'neutral' },
  { label: 'Compliance', value: '86%', badge: '▲4', trend: 'up' },
  { label: 'Critical gaps', value: '14', badge: '▼3', trend: 'down' }
];

export const INITIAL_FILTERS: FilterState = {
  line: 'Line 3',
  role: 'Maintenance Technician',
  skillFocus: 'Quality Control',
  period: 'This quarter'
};

export const INITIAL_READINESS_ROLE=[
                { name: 'Production Operator', pct: 66 },
                { name: 'Maintenance Technician', pct: 82 },
                { name: 'Quality Inspector', pct: 79 },
                { name: 'Safety Supervisor', pct: 84 },
              ]