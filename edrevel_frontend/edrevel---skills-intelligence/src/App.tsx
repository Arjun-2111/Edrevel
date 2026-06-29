import React, { useState, useEffect } from 'react';
import { Search, ArrowRight, Sparkles, Sliders, CloudCog } from 'lucide-react';
import { SkillPill, Message, FilterState, PersonData, BarData, MetricData, KpiData, ChartData } from './types';
import {
  INITIAL_SKILLS,
  INITIAL_METRICS,
  INITIAL_FILTERS,
  MOCK_SCENARIOS,
  SUGGESTED_PROMPTS,
  INITIAL_READINESS_ROLE
} from './data';

import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Sparkline from './components/Sparkline';
import ThreadView from './components/ThreadView';
import RightPane from './components/RightPane';

export default function App() {
  const [activeNav, setActiveNav] = useState('command');
  const [skillPills, setSkillPills] = useState<SkillPill[]>(INITIAL_SKILLS);
  const [metrics, setMetrics] = useState<MetricData[]>(INITIAL_METRICS);
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [activePaneView, setActivePaneView] = useState<'readiness' | 'filters' | 'inspector' | null>('filters');
  const [messages, setMessages] = useState<Message[]>([]);
  console.log("messages",messages)
  const [started, setStarted] = useState(false);
  const [lastTag, setLastTag] = useState('si');
  const [chatInput, setChatInput] = useState('');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);
  const [conversationId,setConversationId] = useState('');
  const [activeFilters,setActiveFilters]=useState(false);
  const [readinessRoles,setReadinessRoles]=useState(INITIAL_READINESS_ROLE);
  const [lastResponse,setLastResponse]=useState({});
  useEffect(()=>{
    if(!conversationId){
      setConversationId(`demoId-${Date.now()}`)
    }
  },[])

  // Trigger Toast helper
  const triggerToast = (msg: string, type: 'success' | 'info' = 'success') => {
    setToast({ message: msg, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  // Switch tab with a quick notice
  const handleNavChange = (nav: string) => {
    setActiveNav(nav);
    if (nav !== 'command') {
      triggerToast(`Switched workspace context to ${nav}. Intelligence dashboard remains active.`, 'info');
    }
  };

  // Toggle active status for skill pills
  const handleTogglePill = (index: number) => {
    const updated = [...skillPills];
    updated[index].active = !updated[index].active;
    setSkillPills(updated);
    triggerToast(
      `Sensor "${updated[index].label}" ${updated[index].active ? 'activated' : 'deactivated'}.`,
      'info'
    );
  };

  // Allow adding dynamic custom skills
  const handleAddPill = () => {
    const name = prompt('Enter custom intelligence skill focus area:');
    if (!name || !name.trim()) return;
    
    const newId = `pill-${Date.now()}`;
    const newPill: SkillPill = {
      id: newId,
      label: name.trim(),
      active: true,
    };
    
    setSkillPills(prev => [...prev, newPill]);
    triggerToast(`Custom skill "${name}" successfully registered and active.`);
  };

  // Open/Close sliding drawers
  const handleTogglePane = (view: 'readiness' | 'filters' | 'inspector') => {
    if (activePaneView === view) {
      setActivePaneView(null);
    } else {
      setActivePaneView(view);
    }
  };

  const toPersonStatus = (status?: string): PersonData['status'] => {
    if (!status) return 'a';
    const normalizedStatus = status.toLowerCase();
    if (normalizedStatus.includes('non') || normalizedStatus.includes('gap') || normalizedStatus.includes('risk')) {
      return 'r';
    }
    if (normalizedStatus.includes('compliant') || normalizedStatus.includes('ready')) {
      return 'g';
    }
    return 'a';
  };

  const mapQueryResolveToScenario = (queryResolve: any) => {
    const visualizations = Array.isArray(queryResolve?.visualizations)
      ? queryResolve.visualizations
      : [];
    const mapVisualizationBars = (visualization: any): BarData[] => {
      const xKey = visualization?.xKey ?? visualization?.xAxis;
      const yKey = visualization?.yKey ?? visualization?.yAxis;
      const normalizedYKey = typeof yKey === 'string' ? yKey.replace(/\s*\([^)]*\)\s*/g, '').trim() : undefined;

      return Array.isArray(visualization?.data)
        ? visualization.data.map((item: any) => ({
            name: item[xKey] ?? item.skill ?? item.name ?? item.label ?? 'Skill',
            value: Number(
              item[yKey] ??
              item[normalizedYKey] ??
              item.averageScore ??
              item.score ??
              item.value ??
              item.percent ??
              0
            ),
          }))
        : [];
    };

    const charts: ChartData[] = visualizations
      .map((visualization: any) => ({
        type: visualization?.type ?? 'bar',
        title: visualization?.title,
        xAxis: visualization?.xAxis ?? visualization?.xKey,
        yAxis: visualization?.yAxis ?? visualization?.yKey,
        bars: mapVisualizationBars(visualization),
      }))
      .filter((chart: ChartData) => chart.bars.length > 0);
    const bars = charts[0]?.bars ?? [];

    const ppl: PersonData[] = Array.isArray(queryResolve?.people)
      ? queryResolve.people.map((person: any) => ({
          name: person.name ?? person.workerName ?? person.workerId ?? 'Unknown worker',
          role: person.role ?? person.jobRole ?? person.line ?? 'Worker',
          value: Number(person.score ?? person.value ?? person.percent?? person.current_role_readiness ?? 0),
          status: toPersonStatus(person.status),
        }))
      : [];

    const foot = Array.isArray(queryResolve?.suggestedActions)
      ? queryResolve.suggestedActions.map((action: any) => action.label ?? action.actionType).filter(Boolean)
      : [];

    const evidence =Array.isArray(queryResolve?.evidence)?queryResolve?.evidence.map((src :any)=>src.source).filter(Boolean):[];
    const kpis: KpiData[] = Array.isArray(queryResolve?.kpis)
      ? queryResolve.kpis.map((kpi: any) => ({
          title: kpi.title ?? kpi.label ?? 'KPI',
          value: kpi.value ?? '',
          unit: kpi.unit,
        }))
      : [];

    return {
      tag: 'si',
      tagn: 'Skills Intelligence',
      clar: queryResolve?.clarification ?? queryResolve?.clar ?? '',
      intro: queryResolve?.naturalLanguage ?? queryResolve?.answer ?? '',
      bars,
      charts,
      foot,
      ppl,
      assumptions: Array.isArray(queryResolve?.assumptions) ? queryResolve.assumptions : [],
      kpis,
      evidence
    };
  };

  // Process question and return a simulated intelligent agent answer
  const handleSendQuery = async(text: string) => {
    const query = text.trim();
    if (!query) return;

    // Append User Speech bubble
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date(),
      
    };

    setMessages(prev => [...prev, userMsg]);
    setStarted(true);

   
    let payload = {
    question: text,
    context:{
    activeSkills:[...((skillPills.filter((p)=>p.active)).map((p)=>p.label))],
    conversationId:conversationId,
    },
    filters:activeFilters?{...filters}:{}
    }

    console.log("payload",payload,import.meta.env.VITE_BACKEND_URL)
    try{
 const response = await fetch(
    `${import.meta.env.VITE_BACKEND_URL}/v1/query/resolve`,
    {
    method:"POST",
    headers:{
    "Content-Type":"application/json"
    },
    body:JSON.stringify(
     {...payload}
    )
  })
   if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  const queryResolve = await response.json();
  console.log("qr",queryResolve)
  const scenarioResult = mapQueryResolveToScenario(queryResolve);

    // clar: "Ranked plant-wide by workers below role threshold. Assuming all 4 lines —",

//     scenarioResult ={
//     tag: 'si',
//     tagn: 'Skills Intelligence',
//     // clar: "Ranked plant-wide by workers below role threshold. Assuming all 4 lines —",
//     intro: "Three skills are dragging readiness. Preventive Maintenance is the clear #1 — 142 workers below threshold, concentrated on Lines 1 and 4.",
//     bars: [
//       { name: 'Preventive Maintenance', value: 42 },
//       { name: 'Incident Response', value: 55 },
//       { name: 'Troubleshooting', value: 58 },
//       { name: 'Compliance Procedures', value: 64 }
//     ],
//     foot: ["Assign program to gap", "Break down by line"],
//     ppl: [
//       { name: 'Andre Boateng', role: 'Production Operator', value: 42, status: 'r' as const },
//       { name: 'James Whitfield', role: 'Production Operator', value: 60, status: 'a' as const }
//     ],
//     assumptions:['sdfsd'],
//     kpi:[]
// }
     const sysMsg: Message = {
        id: `sys-${Date.now()}`,
        sender: 'system',
        text: '',
        tag: scenarioResult?.tag,
        tagn: scenarioResult?.tagn,
        clar: scenarioResult?.clar,
        intro: scenarioResult?.intro,
        bars: scenarioResult?.bars,
        charts: scenarioResult?.charts,
        ppl: scenarioResult?.ppl as PersonData[] | undefined,
        kpis: scenarioResult?.kpis,
        foot: scenarioResult?.foot,
        timestamp: new Date(),
        conversationId:conversationId,
        assumptions:scenarioResult?.assumptions[0]??"",
        evidence:scenarioResult?.evidence?scenarioResult?.evidence?.join(','):""
      };

     
// setMessages(prev => [...prev, sysMsg]);
setMessages(prev => [...prev, sysMsg]);
setLastResponse(sysMsg);
setLastTag(scenarioResult.tag);


    }catch(error){
      console.log("err",error)
    }

     
    // Timeout to simulate processing computation
//     setTimeout(() => {
//       const normalizedQuery = query.toLowerCase();
//       let scenarioResult;

//       if (/gap|weak|low|behind/i.test(normalizedQuery)) {
//         scenarioResult = MOCK_SCENARIOS.gaps;
//       } else if (/complian|safety|loto|osha/i.test(normalizedQuery)) {
//         scenarioResult = MOCK_SCENARIOS.compliance;
//       } else if (/ready|advance|promote|shift/i.test(normalizedQuery)) {
//         scenarioResult = MOCK_SCENARIOS.readiness;
//       } else {
//         // Fallback dynamic generator matching active filter parameters
//         scenarioResult = {
//           tag: 'si',
//           tagn: 'Skills Intelligence',
//           clar: `Resolved for ${filters.line} · ${filters.role} focus area: ${filters.skillFocus}.`,
//           intro: `Under the skill focus "${filters.skillFocus}" during "${filters.period}" in ${filters.line === 'All lines' ? 'all production lines' : filters.line}, here is the resolved intelligence snapshot for the active ${filters.role === 'All' ? 'operator' : filters.role} workforce:`,
//           bars: [
//             { name: `${filters.skillFocus} Core Practice`, value: 84 },
//             { name: 'Standard Safety Protocols', value: 71 },
//             { name: 'Emergency Diagnostics', value: 55 },
//           ] as BarData[],
//           foot: ["Customize training track", "Alert operations supervisor"]
//         };
//       }


// //       ```json
// // {
// //   "answerType": "text | people_list | chart | kpi_cards | mixed | clarification",
// //   "naturalLanguage": "Human-readable answer.",
// //   "assumptions": [
// //     "Filtered to Line 4",
// //     "Requirement interpreted as Machine Safety"
// //   ],
// //   "visualizations": [
// //     {
// //       "type": "horizontal_bar",
// //       "title": "Top skill gaps",
// //       "description": "Workers below role threshold by skill.",
// //       "xKey": "skill",
// //       "yKey": "belowThresholdWorkers",
// //       "series": [
// //         {
// //           "key": "belowThresholdWorkers",
// //           "label": "Workers below threshold",
// //           "unit": "workers"
// //         }
// //       ],
// //       "data": [
// //         {
// //           "skill": "Preventive Maintenance",
// //           "belowThresholdWorkers": 142,
// //           "averageScore": 42
// //         }
// //       ]
// //     }
// //   ],
// //   "people": [
// //     {
// //       "workerId": "W0002",
// //       "name": "Andre Boateng",
// //       "role": "Production Operator",
// //       "line": "Line 4",
// //       "score": 42,
// //       "status": "non_compliant"
// //     }
// //   ],
// //   "kpis": [
// //     {
// //       "label": "Readiness Index",
// //       "value": "78%",
// //       "delta": "+6"
// //     }
// //   ],
// //   "suggestedActions": [
// //     {
// //       "label": "Auto-assign certification",
// //       "actionType": "assign_program",
// //       "payload": {
// //         "program": "OSHA 1910 Refresher"
// //       }
// //     }
// //   ],
// //   "evidence": [
// //     {
// //       "source": "certifications.json",
// //       "recordType": "certification",
// //       "recordId": "C0001",
// //       "fields": ["workerId", "requirement", "score", "status"]
// //     }
// //   ]
// // }
// // ```

// // "people": [
// //     {
// //       "workerId": "W0002",
// //       "name": "Andre Boateng",
// //       "role": "Production Operator",
// //       "line": "Line 4",
// //       "score": 42,
// //       "status": "non_compliant"
// //     }
// //   ],



//       const sysMsg: Message = {
//         id: `sys-${Date.now()}`,
//         sender: 'system',
//         text: '',
//         tag: scenarioResult.tag,
//         tagn: scenarioResult.tagn,
//         clar: scenarioResult.clar,
//         intro: scenarioResult.intro,
//         bars: scenarioResult.bars,
//         ppl: scenarioResult.ppl as PersonData[] | undefined,
//         foot: scenarioResult.foot,
//         timestamp: new Date(),
//         conversationId:conversationId,
//         filters:activeFilters?{filters}:{}
//       };

//       setMessages(prev => [...prev, sysMsg]);
//       setLastTag(scenarioResult.tag);
//     }, 250);
  };

  // Submit suggestion cards from landing
  const handleAskSuggestion = async(index: number) => {
    const suggested = SUGGESTED_PROMPTS[index];
    handleSendQuery(suggested.title);
  };

  // Handle active search submission inside bottom dock
  const handleDockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    handleSendQuery(chatInput.trim());
    setChatInput('');
  };

  // Apply filters action and notify active query
  const handleApplyFilters = () => {
    triggerToast('Filters successfully applied to active conversation!');
    
    // If conversation is already running, notify current query parameters updated
    setActiveFilters(!activeFilters);
    
  };

  const getReadinessData=async()=>{
    try {
       const response = await fetch(
    `${import.meta.env.VITE_BACKEND_URL}/v1/readiness/snapshot`,
    {
    method:"GET",
    headers:{
    "Content-Type":"application/json"
    }
  })
   if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }
  const MetricsData =await response.json();
//   {
//     "as_of": "2026-06-01",
//     "workforce_size": 480,
//     "readiness_index": 93.9,
//     "job_ready_now": 475,
//     "compliance_percent": 37.3,
//     "critical_gaps": 8,
//     "by_role": {
//         "Production Operator": 95.7,
//         "Maintenance Technician": 90.7,
//         "Quality Inspector": 91.4,
//         "Safety Supervisor": 88.1
//     },
//     "by_line": {
//         "Line 1": 95.1,
//         "Line 2": 94.1,
//         "Line 3": 94.9,
//         "Line 4": 91.5
//     }
// }
  const setMetricsData = [
  { label: 'Readiness Index', value: `${MetricsData.readiness_index??'0'}%`,  },
  { label: 'Job-ready now', value: `${MetricsData.job_ready_now??'0'}`, subValue: `/${MetricsData.workforce_size}`},
  { label: 'Compliance', value: `${MetricsData.compliance_percent??'0'}%`  },
  { label: 'Critical gaps', value: `${MetricsData.critical_gaps??'0'}` }
];
 const readinessRoleData=[
                { name: 'Production Operator', pct: MetricsData.by_role['Production Operator']??0 },
                { name: 'Maintenance Technician', pct: MetricsData.by_role['Maintenance Technician']??0 },
                { name: 'Quality Inspector', pct: MetricsData.by_role['Quality Inspector']??0 },
                { name: 'Safety Supervisor', pct: MetricsData.by_role['Safety Supervisor']??0 },
              ]
  setMetrics([...setMetricsData]);
  setReadinessRoles(readinessRoleData);
    } catch (error) {
      console.log("error",error);
    }
  }

  const getHealth=async()=>{
      try {
           const response = await fetch(
             `${import.meta.env.VITE_BACKEND_URL}/health`,
             {
               method: "GET",
               headers: {
                 "Content-Type": "application/json",
               },
             },
           );
           if (!response.ok) {
             throw new Error(`HTTP Error: ${response.status}`);
           }
      } catch (error) {
        console.log("ERROR:",error)
      }
  }

  useEffect(()=>{
    getHealth();
    getReadinessData();
  },[]
)

  return (
    <div className={`app ${activePaneView ? 'pane-open' : ''} select-none`} id="edrevel-app-root">
      {/* LEFT NAVIGATION SIDEBAR */}
      <Sidebar activeNav={activeNav} setActiveNav={handleNavChange} />

      {/* CENTER WORKSPACE SECTION (ALWAYS ACTIVE SINGLE PAGE) */}
      <section className="center relative flex flex-col h-full overflow-hidden">
        {/* TOAST SYSTEM ALERTS */}
        {/* {toast && (
          <div className="absolute top-[72px] left-1/2 -translate-x-1/2 z-50 bg-[#0E2440] text-white border border-slate-700 rounded-xl px-4 py-2.5 shadow-lg flex items-center gap-2 text-xs font-semibold animate-rise">
            <span className="w-2 h-2 rounded-full bg-[#1497B8] animate-ping" />
            {toast.message}
          </div>
        )} */}

        {/* TOP BAR / SENSORS & CONTROLS */}
        <TopBar
          skillPills={skillPills}
          onTogglePill={handleTogglePill}
          onAddPill={handleAddPill}
          activePaneView={activePaneView}
          onTogglePane={handleTogglePane}
        />

        {/* LIVE METRICS / SPARKLINES STRIP */}
        {messages.length==0 &&
        <div className="datastrip select-none shrink-0 border-b border-line bg-white/45">
          <Sparkline values={[95,94,95,91]}/>
          <div className="dchips flex-1 flex gap-2 overflow-x-auto whitespace-nowrap">
            {metrics.map((metric, idx) => (
              <div key={idx} className="dchip flex-shrink-0 hover:border-teal/30 transition-all cursor-pointer">
                <div className="l">{metric.label}</div>
                <div className="v">
                  {metric.value}
                  {metric.subValue && (
                    <small className="mono text-[11px] text-muted2 font-normal">
                      {metric.subValue}
                    </small>
                  )}
                  {metric.badge && (
                    <small className={metric.trend === 'up' ? 'up' : metric.trend === 'down' ? 'down' : 'text-muted2'}>
                      {metric.badge}
                    </small>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        }

        {/* CONVERSATIONAL CANVAS VIEW */}
        <ThreadView
          started={started}
          messages={messages}
          filters={filters}
          onAskSuggestion={handleAskSuggestion}
          onCustomSubmit={handleSendQuery}
          onOpenFilters={() => handleTogglePane('filters')}
          onOpenSources={() => handleTogglePane('inspector')}
        />

        {/* BOTTOM QUERY INPUT DOCK */}
        {started && (
          <div className="dock select-none shrink-0 bg-white/60 backdrop-blur-md border-t border-line">
            <form onSubmit={handleDockSubmit} className="askbar focus-within:ring-4 focus-within:ring-teal-bg">
              <span className="spk">
                <Sparkles className="w-4 h-4 text-purple" />
              </span>
              <input
                type="text"
                placeholder="Ask Edrevel — your skills are active..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 text-sm outline-none border-none py-1.5 text-ink"
                id="dockInput"
              />
              <button type="submit" className="send hover:bg-teal-l active:scale-95 transition-all">
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
            <div className="dock-hint select-none">
              Edrevel asks a clarifying question when your request is ambiguous — no filters or manual reports builders required.
            </div>
          </div>
        )}
      </section>

      {/* RIGHT SIDEBAR DRAWERS */}
      {activePaneView && (
        <RightPane
          view={activePaneView}
          onClose={() => setActivePaneView(null)}
          filters={filters}
          setFilters={setFilters}
          lastTag={lastTag}
          onApplyFilters={handleApplyFilters}
          readinessRoles={readinessRoles}
          metrics={metrics}
          lastResponse={lastResponse}
        />
      )}
    </div>
  );
}
