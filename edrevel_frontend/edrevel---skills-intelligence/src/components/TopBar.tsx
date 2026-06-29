import React from 'react';
import { Sliders, Gauge, Eye, Download, Info } from 'lucide-react';
import { SkillPill } from '../types';

interface TopBarProps {
  skillPills: SkillPill[];
  onTogglePill: (index: number) => void;
  onAddPill: () => void;
  activePaneView: 'readiness' | 'filters' | 'inspector' | null;
  onTogglePane: (view: 'readiness' | 'filters' | 'inspector') => void;
}

export default function TopBar({
  skillPills,
  onTogglePill,
  onAddPill,
  activePaneView,
  onTogglePane,
}: TopBarProps) {
  const getPillClass = (pill: SkillPill) => {
    if (!pill.active) return '';
    if (pill.id === 'si') return 'on si';
    if (pill.id === 'co') return 'on p';
    if (pill.id === 're') return 'on g';
    if (pill.id === 'a') return 'on a';
    return 'on r';
  };

  return (
    <div className="c-top select-none shrink-0" id="top-bar-component">
      <span className="skills-label">SKILLS</span>
      
      <div className="skill-pills">
        {skillPills.map((pill, idx) => (
          <button
            key={pill.id}
            onClick={() => onTogglePill(idx)}
            className={`spill ${getPillClass(pill)} hover:scale-[1.02] active:scale-[0.98] transition-all`}
          >
            <span className="d"></span>
            {pill.label}
          </button>
        ))}
        
        {/* <button
          onClick={onAddPill}
          className="spill add hover:border-teal hover:text-teal transition-colors"
        >
          + Add
        </button> */}
      </div>

      <div className="actions">
        <button
          onClick={() => onTogglePane('readiness')}
          className={`abtn ${activePaneView === 'readiness' ? 'on' : ''}`}
          title="Readiness snapshot"
        >
          <Gauge className="w-4 h-4" />
          <span className="tip">Readiness snapshot</span>
        </button>

        <button
          onClick={() => onTogglePane('filters')}
          className={`abtn ${activePaneView === 'filters' ? 'on' : ''}`}
          title="Filters"
        >
          <Sliders className="w-4 h-4" />
          <span className="tip">Filters</span>
        </button>

        <button
          onClick={() => onTogglePane('inspector')}
          className={`abtn ${activePaneView === 'inspector' ? 'on' : ''}`}
          title="Inspect sources"
        >
          <Info className="w-4 h-4" />
          <span className="tip">Inspect sources</span>
        </button>

        <button
          onClick={() => alert('Exporting one-page readiness report (PDF) for current active session...')}
          className="abtn"
          title="Export brief"
        >
          <Download className="w-4 h-4" />
          <span className="tip">Export brief</span>
        </button>
      </div>
    </div>
  );
}
