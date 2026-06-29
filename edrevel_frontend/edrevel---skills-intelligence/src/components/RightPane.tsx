import React from 'react';
import { X, Check, Database, Award, ClipboardCheck, BookOpen, CloudCog } from 'lucide-react';
import { FilterState } from '../types';

interface RightPaneProps {
  view: 'readiness' | 'filters' | 'inspector';
  onClose: () => void;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  lastTag: string;
  onApplyFilters: () => void;
  readinessRoles :any
  metrics :any,
  lastResponse :any
}

export default function RightPane({
  view,
  onClose,
  filters,
  setFilters,
  lastTag,
  onApplyFilters,
  readinessRoles,
  metrics,
  lastResponse
}: RightPaneProps) {
  const barColor = (val: number) => {
    if (val >= 80) return 'var(--green)';
    if (val >= 65) return '#6FAE54';
    if (val >= 50) return 'var(--amber)';
    return 'var(--red)';
  };

  const getRingSVG = (pct: number) => {
    const r = 52;
    const c = 2 * Math.PI * r;
    const off = c * (1 - pct / 100);
    return (
      <svg className="ring" width="130" height="130">
        <circle cx="65" cy="65" r={r} fill="none" stroke="var(--canvas)" strokeWidth="13" />
        <circle
          cx="65"
          cy="65"
          r={r}
          fill="none"
          stroke="var(--teal-l)"
          strokeWidth="13"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={off}
          transform="rotate(-90 65 65)"
          className="transition-all duration-700 ease-out"
        />
        <text x="65" y="62" textAnchor="middle" fontSize="26" fontFamily="Space Grotesk" fontWeight="600" fill="var(--ink)">
          {pct}
        </text>
        <text x="65" y="80" textAnchor="middle" fontSize="9.5" fill="var(--muted)" letterSpacing="1">
          READY
        </text>
      </svg>
    );
  };

  const handleFilterSelect = (key: keyof FilterState, val: string) => {
    setFilters(prev => ({ ...prev, [key]: val }));
  };
console.log("dfsd",metrics)
  return (
    <aside className="pane h-full" id="right-pane-component">
      <div className="pane-h select-none">
        <h3 className="font-semibold text-gray-900">
          {view === "readiness" && "Readiness snapshot"}
          {view === "filters" && "Filters"}
          {view === "inspector" && "Sources & reasoning"}
        </h3>
        <button
          className="x hover:scale-105 active:scale-95 transition-all"
          onClick={onClose}
          id="close-pane-btn"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="pane-body">
        {view === "readiness" && (
          <div className="animate-fade">
            {getRingSVG(metrics?.[0]?.value ?? 0)}
            <div className="text-center mb-5">
              {/* <span className="pill g text-[11px] font-semibold">▲ +6 pts this quarter</span> */}
            </div>

            <p className="pane-eye">By Role Profile</p>
            <div className="flex flex-col gap-3.5 mb-6">
              {readinessRoles.map((role) => (
                <div key={role.name} className="mb">
                  <div className="nm text-xs text-gray-700 flex-1">
                    {role.name}
                  </div>
                  <div className="bar max-w-[90px]">
                    <i
                      style={{
                        width: `${role.pct}%`,
                        backgroundColor: barColor(role.pct),
                      }}
                    ></i>
                  </div>
                  <div className="v">{role.pct}%</div>
                </div>
              ))}
            </div>

            {/* <p className="pane-eye">Lifecycle Stage Load</p>
            <div className="flex flex-col gap-1 rounded-xl border border-gray-100 overflow-hidden">
              {[
                { label: 'Assess', val: 86, desc: 'workers in diagnostic stage' },
                { label: 'Develop', val: 142, desc: 'active training paths' },
                { label: 'Validate', val: 74, desc: 're-certifications pending' },
                { label: 'Deploy', val: metrics?.[1]?.value??0, desc: 'fully job-ready' },
              ].map(stage => (
                <div key={stage.label} className="src hover:bg-slate-50 transition-colors px-3 py-2 border-b last:border-0 border-gray-100">
                  <div className="si text-xs font-mono font-bold bg-[#E2F1F7] text-[#0E7BA0]">{stage.val}</div>
                  <div>
                    <b className="text-xs text-gray-800">{stage.label}</b>
                    <span className="text-[10px] text-gray-500">{stage.desc}</span>
                  </div>
                </div>
              ))}
            </div> */}
          </div>
        )}

        {view === "filters" && (
          <div className="animate-fade flex flex-col h-full justify-between">
            <div>
              <div className="fopt">
                <p className="pane-eye">Production Line</p>
                <div className="fpills">
                  {["All lines", "Line 1", "Line 2", "Line 3", "Line 4"].map(
                    (line) => (
                      <button
                        key={line}
                        className={`fpill ${filters.line === line ? "on" : ""}`}
                        onClick={() => handleFilterSelect("line", line)}
                      >
                        {line}
                      </button>
                    ),
                  )}
                </div>
              </div>

              <div className="fopt">
                <p className="pane-eye">Workforce Role</p>
                <div className="fpills">
                  {[
                    "All",
                    "Production Operator",
                    "Maintenance Technician",
                    "Quality Inspector",
                    "Safety Supervisor",
                  ].map((role) => (
                    <button
                      key={role}
                      className={`fpill ${filters.role === role ? "on" : ""}`}
                      onClick={() => handleFilterSelect("role", role)}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              <div className="fopt">
                <p className="pane-eye">Skill Focus Area</p>
                <div className="fpills">
                  {[
                    "Machine Safety",
                    "Quality Control",
                    "Preventive Maintenance",
                    "Compliance",
                  ].map((focus) => (
                    <button
                      key={focus}
                      className={`fpill ${filters.skillFocus === focus ? "on" : ""}`}
                      onClick={() => handleFilterSelect("skillFocus", focus)}
                    >
                      {focus}
                    </button>
                  ))}
                </div>
              </div>

              <div className="fopt">
                <p className="pane-eye">Time Horizon</p>
                <div className="fpills">
                  {["This quarter", "30 days", "12 months"].map((period) => (
                    <button
                      key={period}
                      className={`fpill ${filters.period === period ? "on" : ""}`}
                      onClick={() => handleFilterSelect("period", period)}
                    >
                      {period}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              style={{ background: "#0e7ba0" }}
              className="w-full mt-6 bg-ink text-white font-semibold py-3 rounded-xl hover:bg-teal-l active:scale-[0.99] transition-all text-xs"
              onClick={onApplyFilters}
              id="apply-filters-action"
            >
              Apply to Conversation
            </button>
          </div>
        )}

        {view === "inspector" && (
          <>
           {lastResponse.evidence ? (
              <div className="animate-fade">
                <p className="pane-eye">What this answer used</p>
                <div className="text-xs text-ink2 leading-relaxed bg-[#F4F7FB] border border-gray-100 rounded-xl p-3.5">
                  <p>Sources:&nbsp;{lastResponse.evidence}</p>
                </div>
              </div>
            ) : (
               <div className="animate-fade">
                <p className="pane-eye">What this answer used</p>
                <div className="text-xs text-ink2 leading-relaxed bg-[#F4F7FB] border border-gray-100 rounded-xl p-3.5">
                  <p>No questions asked so far.</p>
                </div>
              </div>
            )}<br/>
            {lastResponse.assumptions ? (
              <div className="animate-fade">
                <p className="pane-eye">What this answer compiled</p>
                <div className="text-xs text-ink2 leading-relaxed bg-[#F4F7FB] border border-gray-100 rounded-xl p-3.5">
                  <p>{lastResponse.assumptions}</p>
                </div>
              </div>
            ) : (
               <div className="animate-fade">
                <p className="pane-eye">What this answer compiled</p>
                <div className="text-xs text-ink2 leading-relaxed bg-[#F4F7FB] border border-gray-100 rounded-xl p-3.5">
                  <p>No questions asked so far.</p>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </aside>
  );
}
